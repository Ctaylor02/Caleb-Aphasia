/* =============================================================================
  File: finalPromptsView.js
  Path: js/forms/prompting/views/finalPromptsView.js
  Description: Renders final AI-generated prompts and handles regeneration or backtracking.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import { callAPI } from '../../../api/languageModelAPI.js';
import * as dom from '../utils/dom.js';
import state from '../../../utils/state.js';
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';
import { createSubcategories } from './subcategoriesView.js';

/**
 * Generates and displays final sentence prompts using the selected category and subcategory.
 * Adds TTS playback, back navigation, and regeneration logic with exclusion tracking.
 *
 * @param {string} exclude - Comma-delimited list of prompt phrases to avoid.
 * @returns {Promise<void>}
 */
export async function createFinalPrompts(exclude) {
	showLoadingIn('#final-prompts-section');
	dom.finalPromptPhase();

	const category = state.cachedOriginalCategory;
	const subcategory = state.cachedSubcategory;
	const trainingData = state.cachedTrainingData;
	const conversation = state.cachedConversation;

	const promptsDiv = document.getElementById('final-prompts');
	promptsDiv.innerHTML = "";

	document.getElementById('final-prompts-title').textContent = subcategory + ' Prompts';

	// -------------------------
	// Heading & Back Button
	// -------------------------
	const finalPromptHeadingDiv = document.getElementById("final-prompts-heading");
	finalPromptHeadingDiv.innerHTML = "";

	const headingWrapper = document.createElement("div");
	headingWrapper.className = "heading-wrapper";

	const finalBackButton = document.createElement("button");
	finalBackButton.className = "back-button";
	finalBackButton.innerHTML = `<i class="fas fa-arrow-left"></i>`;

	finalBackButton.addEventListener("click", () => {
		createSubcategories(state.cachedSubcatExclude, 'Y');
	});

	const title = document.createElement("h1");
	title.id = "final-prompts-title";
	title.textContent = subcategory + ' Prompts';

	headingWrapper.appendChild(finalBackButton);
	headingWrapper.appendChild(title);
	finalPromptHeadingDiv.appendChild(headingWrapper);

	// -------------------------
	// Construct model prompt
	// -------------------------
	let finalPrompt =
		`SELECTED CATEGORY: '${category}'\n` +
		`SELECTED SUBCATEGORY: '${subcategory}'\n` +
		`Patient info: ${trainingData}\n` +
		`Conversation data: ${conversation}\n` +
		`You must generate EXACTLY four comma-delimited sentence openings based on the SELECTED SUBCATEGORY and CATEGORY.\n` +
		`The SUBCATEGORY is the MOST important — focus on that.\n` +
		`Each sentence must:\n` +
		`- Start with a short phrase the patient might say (max 4 words)\n` +
		// Eventually I want to just tell it to end with a verb or preposition, but phi4 is still stupid. AI will catch up very soon and this much wrangling will be unnecessary
		`- End with a linking verb: 'is', 'are', 'was', 'were', 'been', 'will', 'of'\n` +
		`- Be simple and readable\n` +
		`EXAMPLE OUTPUT for 'big game': The best scorer is,My favorite plays were,A cool moment was,This reminds me of\n` +
		`⚠️ REQUIRED OUTPUT FORMAT: sentence start, sentence start, sentence start, sentence start\n` +
		`❌ DO NOT add quotes, bullets, newlines, or any explanation.\n` +
		`🚫 DO NOT include a note, model thoughts, or disclaimers.\n` +
		`✅ OUTPUT ONLY the four comma-delimited sentence openings, exactly as instructed.`;

	if (exclude) {
		finalPrompt += `\nDO NOT USE THE FOLLOWING AS PROMPTS: ${exclude}`;
	}

	const finalResponse = await callAPI(finalPrompt);

	if (!finalResponse) {
		console.warn("API call aborted — exiting early.");
		return;
	}

	// Split, clean, and format the response into prompt phrases
	const prompts = finalResponse
		.split(",")
		.slice(0, 4)
		.map(p => formatAphasiaPrompt(p.trim()));

	// -------------------------
	// Render prompts with TTS playback
	// -------------------------
	try {
		prompts.forEach((prompt) => {
			const container = document.createElement("div");
			container.className = "play-container";

			const playButton = document.createElement("button");
			playButton.className = "play-button";
			playButton.innerHTML = `<i class="fa-solid fa-play"></i>`;

			playButton.addEventListener("click", () => {
				speechSynthesis.cancel();

				const utterance = new SpeechSynthesisUtterance(prompt);
				utterance.rate = 0.75;

				speechSynthesis.speak(utterance);
			});

			const promptText = document.createElement("h2");
			promptText.textContent = prompt;

			container.appendChild(playButton);
			container.appendChild(promptText);
			promptsDiv.appendChild(container);
		});
	} catch (error) {
		console.error("Error loading aphasia prompts:", error);
	} finally {
		hideLoading();
	}

	// -------------------------
	// Regenerate Button Logic
	// -------------------------
	const regenerateButton = document.createElement("button");
	regenerateButton.className = "regenerate-button";
	regenerateButton.innerHTML =
		`<i class="fas fa-rotate-right icon-left" style="margin-right: 8px;"></i>Regenerate Prompts`;

	regenerateButton.addEventListener("click", () => {
		let oldExclude = exclude ? exclude.split(",").map(p => p.trim()) : [];
		oldExclude = oldExclude.slice(-12); // Limit to last 12 exclusions
		const newExclude = [...oldExclude, ...prompts].join(", ");
		createFinalPrompts(newExclude);
	});

	const regenerateContainer = document.createElement("div");
	regenerateContainer.className = "play-container";
	regenerateContainer.appendChild(regenerateButton);
	promptsDiv.appendChild(regenerateContainer);
}

/**
 * Formats an AI-generated phrase to be aphasia-friendly by:
 * - Trimming to the first valid "to be" verb (e.g., "is", "was")
 * - Ensuring consistent trailing ellipsis
 *
 * @param {string} sentence - The raw AI output string
 * @returns {string} - The cleaned + truncated version with ellipsis
 */
export function formatAphasiaPrompt(sentence) {
	const keywords = [
		" is ",
		" are ",
		" was ",
		" were ",
		" been ",
		" will ",
		" of ",
		" for ",
		" with "
	];

	let promptEnd = -1;

	for (const keyword of keywords) {
		const index = sentence.indexOf(keyword);

		if (index !== -1) {
			const end = index + keyword.length;

			if (promptEnd === -1 || end < promptEnd) {
				promptEnd = end - 1;
			}
		}
	}

	if (promptEnd !== -1) {
		return sentence.substring(0, promptEnd).trim() + "...";
	} else if (sentence.endsWith("...")) {
		return sentence.trim();
	} else {
		return sentence.trim() + "...";
	}
}
