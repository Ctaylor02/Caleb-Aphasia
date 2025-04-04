/**
 * File: js/forms/prompting/views/finalPromptsView.js
 * Description: Generates and displays final sentence prompts based on selected subcategory and user data,
 *              including speech synthesis, back button handling, and regeneration.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import the language model API call utility
import { callAPI } from '../../../api/languageModelAPI.js';

// Import DOM transition helpers for UI phase switching
import * as dom from '../utils/dom.js';

// Import app-wide state for cached inputs
import state from '../../../utils/state.js';

// Import loading spinner UI helpers
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';

// Import subcategory view for back navigation
import { createSubcategories } from './subcategoriesView.js'

/**
 * Generates and displays final sentence prompts using the selected category and subcategory,
 * updating the UI and attaching playback and regeneration behavior.
 * 
 * @param {string} exclude - Comma-delimited list of prompt phrases to exclude from results.
 * @returns {Promise<void>}
 */
export async function createFinalPrompts(exclude) {
	showLoadingIn('#final-prompts-section');

	const category = state.cachedOriginalCategory;
	const subcategory = state.cachedSubcategory;
	const trainingData = state.cachedTrainingData;
	const conversation = state.cachedConversation;

	const promptsDiv = document.getElementById('final-prompts');
	promptsDiv.innerHTML = "";

	document.getElementById('final-prompts-title').textContent = subcategory + ' Prompts';

	dom.finalPromptPhase();

	// Back Button Logic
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

	// Construct the final prompt string sent to the language model
	let finalPrompt =
		`SELECTED CATEGORY: '${category}'\n` +
		`SELECTED SUBCATEGORY: '${subcategory}'\n` +
		`Patient info: ${trainingData}\n` +
		`Conversation data: ${conversation}\n` +
		`You must generate EXACTLY four comma-delimited sentence openings based on the SELECTED SUBCATEGORY and CATEGORY.\n` +
		`The SUBCATEGORY is the MOST important — focus on that.\n` +
		`Each sentence must:\n` +
		`- Start with a short phrase the patient might say (max 4 words)\n` +
		`- End with 'was...', 'is...', or 'will be...'\n` +
		`- Be simple and readable at a 3rd grade level\n` +
		`EXAMPLE OUTPUT for 'big game': The best scorer was,My favorite play was,A cool moment was,This reminded me of\n` +
		`⚠️ REQUIRED OUTPUT FORMAT: sentence start, sentence start, sentence start, sentence start\n` +
		`❌ DO NOT add quotes, bullets, newlines, or any explanation.\n` +
		`🚫 DO NOT include a note, model thoughts, or disclaimers.\n` +
		`✅ OUTPUT ONLY the four comma-delimited sentence openings, exactly as instructed.`;

	if (exclude) {
		finalPrompt += ` DO NOT USE THE FOLLOWING AS PROMPTS: ${exclude}`;
	}

	const finalResponse = await callAPI(finalPrompt);

	// Gracefully exit if the response is undefined due to abort
	if (!finalResponse) {
		console.warn("API call aborted — exiting early.");
		return;
	}

	// Split, clean, and format the response into prompt phrases
	const prompts = finalResponse
		.split(",")
		.slice(0, 4)
		.map(p => formatAphasiaPrompt(p.trim()));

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

	// Regenerate Button Logic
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
 * Cleans and formats a raw sentence into a properly truncated aphasia-friendly prompt.
 * Ensures it ends at the first occurrence of a "to be" phrase.
 * 
 * @param {string} sentence - The sentence to format.
 * @returns {string} - The cleaned and truncated prompt.
 */
export function formatAphasiaPrompt(sentence) {
	const keywords = [
		" was",
		" is",
		" will be",
		" were",
		" are",
		" have been",
		" has been",
		" had been"
	];

	let promptEnd = -1;

	for (const keyword of keywords) {
		const index = sentence.indexOf(keyword);

		if (index !== -1) {
			const end = index + keyword.length;

			// Track the earliest match
			if (promptEnd === -1 || end < promptEnd) {
				promptEnd = end;
			}
		}
	}

	// Return trimmed sentence with ellipsis
	if (promptEnd !== -1) {
		return sentence.substring(0, promptEnd).trim() + "...";
	} else if (sentence.endsWith("...")) {
		return sentence.trim();
	} else {
		return sentence.trim() + "...";
	}
}
