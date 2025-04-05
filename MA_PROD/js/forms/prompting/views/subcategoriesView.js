/**
 * File: js/forms/prompting/views/subcategoriesView.js
 * Description: Handles fetching and displaying subcategories based on a selected category,
 *              including UI transitions, text-to-speech, and regeneration logic.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import API utility to communicate with the language model
import { callAPI } from '../../../api/languageModelAPI.js';

// Import DOM view transition helpers
import * as dom from '../utils/dom.js';

// Import shared state object for storing session data
import state from '../../../utils/state.js';

// Import loading spinner controls
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';

// Import category and final prompt view loaders
import { createCategories } from './categoriesView.js';
import { createFinalPrompts } from './finalPromptsView.js';

/**
 * Fetches and displays subcategories for a selected category, including UI,
 * speech synthesis, back navigation, and regeneration functionality.
 * 
 * @param {string} exclude - Comma-delimited subcategories to exclude from results.
 * @param {string} cacheFlag - 'Y' to use cached subcategories, 'N' to fetch new ones.
 * @returns {Promise<void>}
 */
export async function createSubcategories(exclude, cacheFlag) {
	showLoadingIn('#subcategory-section');

	const trainingData = state.cachedTrainingData;
	const conversation = state.cachedConversation;
	const originalCategory = state.cachedOriginalCategory;

	state.cachedSubcatExclude = exclude;

	const subcategoriesDiv = document.getElementById("subcategories");
	subcategoriesDiv.innerHTML = "";

	// Set subcategory header
	document.getElementById('subcategory-title').textContent =
		originalCategory + ' Subcategories';

	dom.subcategoryPhase();

	// Back Button Logic
	const subcategoryHeadingDiv = document.getElementById("subcategory-heading");
	subcategoryHeadingDiv.innerHTML = "";

	const headingWrapper = document.createElement("div");
	headingWrapper.className = "heading-wrapper";

	const subcategoryBackButton = document.createElement("button");
	subcategoryBackButton.className = "back-button";
	subcategoryBackButton.innerHTML = `<i class="fas fa-arrow-left"></i>`;

	subcategoryBackButton.addEventListener("click", () => {
		createCategories(state.cachedExclude, 'Y'); // Return to category view
	});

	const heading = document.createElement("h1");
	heading.textContent = originalCategory + ' Subcategories';
	heading.id = 'subcategory-title';

	headingWrapper.appendChild(subcategoryBackButton);
	headingWrapper.appendChild(heading);
	subcategoryHeadingDiv.appendChild(headingWrapper);

	// Construct the subcategory prompt
	let subcategoryPrompt =
		`SELECTED CATEGORY: '${originalCategory}'\n` +
		`Patient info: ${trainingData}\n` +
		`Conversation data: ${conversation}\n` +
		`Return exactly FOUR subcategories the aphasia patient might want to talk about under the selected category.\n` +
		`Each subcategory MUST be:\n` +
		`- One or two simple words\n` +
		`- Include an emoji that clearly represents it\n` +
		`- Written with NO quotes, NO bullets, NO newlines\n` +
		`- Simple and readable for someone with language difficulties\n` +
		`ABSOLUTELY DO NOT add any explanation, intro, or extra text.\n` +
		`⚠️ REQUIRED OUTPUT FORMAT: Category EMOJI, Category EMOJI, Category EMOJI, Category EMOJI\n` +
		`❌ ANY deviation from this format will BREAK the app and confuse the patient.\n` +
		`🚫 DO NOT include a note, model explanation, or "AI disclaimer".\n` +
		`✅ OUTPUT ONLY the four comma-delimited subcategories, exactly as instructed.`;

	if (exclude) {
		subcategoryPrompt += `\nDO NOT USE THE FOLLOWING SUBCATEGORIES: ${exclude}`;
	}

	let subcategories = [];

	// Use cached data if flag is set
	if (state.cachedSubcategories.length > 0 && cacheFlag.toUpperCase() === 'Y') {
		subcategories = state.cachedSubcategories;

	} else {
		const subcategoryResponse = await callAPI(subcategoryPrompt);

		// Exit early if user aborted the request
		if (!subcategoryResponse) {
			console.warn("API call aborted — exiting early.");
			return;
		}

		// Trim response and remove any non-emoji explanation lines
		const lines = subcategoryResponse.trim().split('\n');

		if (lines.length > 1) {
			const lastLine = lines[lines.length - 1];
			const emojiRegex = /[\p{Emoji}\p{Extended_Pictographic}]/u;

			if (!emojiRegex.test(lastLine)) {
				lines.pop();
			}
		}

		let subcategoryString = lines.join('\n');
		
		// If there are no commas and only new lines, replace newlines with commas and remove colons
		if (subcategoryString.indexOf(',') === -1) {
			subcategoryString = subcategoryString.replace(/\n/g, ',').replace(/:/g, '');
		}
		
		// Normalize and format model output
		subcategoryString = subcategoryString
			.replace(/\s+/g, ' ') // Collapse all whitespace
			.trim()
			.replace(
				/(\w+),\s*([\p{Emoji}\p{Extended_Pictographic}]+)/gu,
				'$1 $2,'
			) // Ensure commas follow emoji
			.replace(/\s*,\s*/g, ','); // Trim space around commas
			
		// Remove any character that is not alphabetic, a comma, a space, or an emoji
		const formattedResponse = subcategoryString.replace(/[^A-Za-z,\p{Emoji}\p{Extended_Pictographic}\u200D\uFE0F ]/gu, '');

		// Take first 4 subcategories, capitalize them
		subcategories = formattedResponse
			.split(",")
			.slice(0, 4)
			.map(s => s.trim().charAt(0).toUpperCase() + s.trim().slice(1));

		state.cachedSubcategories = subcategories;
	}

	try {
		subcategories.forEach((subcategory) => {
			const container = document.createElement("div");
			container.className = "play-container";

			const playButton = document.createElement("button");
			playButton.className = "play-button";
			playButton.innerHTML = `<i class="fa-solid fa-play"></i>`;

			playButton.addEventListener("click", (e) => {
				e.stopPropagation();

				// Remove emoji characters before speaking
				speechSynthesis.cancel();

				const cleanSubcategory = subcategory.replace(
					/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu,
					''
				);

				const utterance = new SpeechSynthesisUtterance(cleanSubcategory);
				utterance.rate = 0.75;

				speechSynthesis.speak(utterance);
			});

			const subcategoryButton = document.createElement("button");
			subcategoryButton.className = "category-button";
			subcategoryButton.textContent = subcategory;

			subcategoryButton.addEventListener("click", () => {
				state.cachedSubcategory = subcategory;
				createFinalPrompts('');
			});

			container.appendChild(playButton);
			container.appendChild(subcategoryButton);
			subcategoriesDiv.appendChild(container);
		});

	} catch (error) {
		console.error("Error loading subcategories:", error);

	} finally {
		hideLoading();
	}

	// Regenerate Button Logic
	const regenerateButton = document.createElement("button");
	regenerateButton.className = "regenerate-button";

	regenerateButton.innerHTML = `
		<i class="fas fa-rotate-right" style="margin-right: 8px;"></i>
		Regenerate Subcategories
	`;

	regenerateButton.addEventListener("click", () => {
		let oldExclude = exclude ? exclude.split(",").map(s => s.trim()) : [];

		oldExclude = oldExclude.slice(-12); // Limit to 12 exclusions for token efficiency

		const newExclude = [...oldExclude, ...subcategories].join(", ");

		createSubcategories(newExclude, 'N');
	});

	const regenerateContainer = document.createElement("div");
	regenerateContainer.className = "play-container";

	regenerateContainer.appendChild(regenerateButton);
	subcategoriesDiv.appendChild(regenerateContainer);
}
