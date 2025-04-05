/**
 * File: js/forms/prompting/views/categoriesView.js
 * Description: Handles fetching, formatting, and displaying prompting categories from the language model API,
 *              and wires up speech, back, and regenerate functionality.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import the API call utility for communicating with the language model
import { callAPI } from '../../../api/languageModelAPI.js';

// Import DOM transition helpers for view switching
import * as dom from '../utils/dom.js';

// Import shared state for caching values across prompting steps
import state from '../../../utils/state.js';

// Import UI loading spinner utilities
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';

// Import subcategory view logic to display next step of prompting
import { createSubcategories } from './subcategoriesView.js';

/**
 * Fetches categories from the language model based on current training and conversation data.
 * Displays category buttons with speech and navigation functionality.
 * Handles back button, loading states, and regenerating excluded categories.
 * 
 * @param {string} exclude - Comma-delimited list of category strings to exclude from regeneration.
 * @param {string} cacheFlag - 'Y' to use cached categories, 'N' to regenerate fresh.
 * @returns {Promise<void>}
 */
export async function createCategories(exclude, cacheFlag) {
	showLoadingIn('#category-section');

	const trainingData = state.cachedTrainingData;
	const conversation = state.cachedConversation;
	state.cachedExclude = exclude;

	dom.categoryPhase();

	// Back Button Logic
	const categoryHeadingDiv = document.getElementById("category-heading");
	categoryHeadingDiv.innerHTML = "";

	const headingWrapper = document.createElement("div");
	headingWrapper.className = "heading-wrapper";

	const categoryBackButton = document.createElement("button");
	categoryBackButton.className = "back-button";
	categoryBackButton.innerHTML = `<i class="fas fa-arrow-left"></i>`;

	categoryBackButton.addEventListener("click", () => {
		dom.promptingStartPhase();

		document.getElementById("training-input").value = state.cachedTrainingData;
		document.getElementById("conversation-input").value = state.cachedConversation;
	});

	const heading = document.createElement("h1");
	heading.textContent = "Categories";

	headingWrapper.appendChild(categoryBackButton);
	headingWrapper.appendChild(heading);
	categoryHeadingDiv.appendChild(headingWrapper);

	// Construct the category prompt
	let categoryPrompt =
		`Patient info: ${trainingData}\n` +
		`Conversation data: ${conversation}\n` +
		`Return exactly FOUR categories the aphasia patient may want to talk about.\n` +
		`Each category MUST be:\n` +
		`- One or two basic words\n` +
		`- Include an emoji that clearly represents it\n` +
		`- Written with NO quotes, NO bullets, NO newlines\n` +
		`- Simple and readable for someone with language difficulties\n` +
		`ABSOLUTELY DO NOT add any explanation, intro, or extra text.\n` +
		`⚠️ REQUIRED OUTPUT FORMAT: Category EMOJI, Category EMOJI, Category EMOJI, Category EMOJI\n` +
		`❌ ANY deviation from this format will BREAK the app and confuse the patient.\n` +
		`🚫 DO NOT include a note, model explanation, or "AI disclaimer".\n` +
		`✅ OUTPUT ONLY the four comma-delimited categories, exactly as instructed.`;

	if (exclude) {
		categoryPrompt += `\nDO NOT USE THE FOLLOWING CATEGORIES: ${exclude}`;
	}

	const categoriesDiv = document.getElementById("categories");
	categoriesDiv.innerHTML = "";

	let categories = [];

	// Use cached categories if available and cacheFlag allows
	if (state.cachedCategories.length > 0 && cacheFlag.toUpperCase() === 'Y') {
		categories = state.cachedCategories;

	} else {
		const categoryResponse = await callAPI(categoryPrompt);

		// Gracefully exit if the response is undefined due to abort
		if (!categoryResponse) {
			console.warn("API call aborted — exiting early.");
			return;
		}

		const lines = categoryResponse.trim().split('\n');

		// Remove last line if it does not contain emoji (e.g., SLM explanations)
		if (lines.length > 1) {
			const lastLine = lines[lines.length - 1];
			const emojiRegex = /[\p{Emoji}\p{Extended_Pictographic}]/u;

			if (!emojiRegex.test(lastLine)) {
				lines.pop();
			}
		}

		let categoryString = lines.join('\n');

		// If there are no commas and only new lines, replace newlines with commas and remove colons
		if (categoryString.indexOf(',') === -1) {
			categoryString = categoryString.replace(/\n/g, ',').replace(/:/g, '');
		}
		
		// Normalize response formatting
		categoryString = categoryString
			.replace(/\s+/g, ' ') // Collapse whitespace
			.trim()
			.replace(
				/(\w+),\s*([\p{Emoji}\p{Extended_Pictographic}]+)/gu,
				'$1 $2,'
			) // Ensure comma comes after emoji
			.replace(/\s*,\s*/g, ','); // Remove spaces around commas
			
		// Remove any character that is not alphabetic, a comma, a space, or an emoji
		const formattedResponse = categoryString.replace(/[^A-Za-z,\p{Emoji}\p{Extended_Pictographic}\u200D\uFE0F ]/gu, '');
		
		// Capitalize and store first 4 categories
		categories = formattedResponse
			.split(",")
			.slice(0, 4)
			.map(s => s.trim().charAt(0).toUpperCase() + s.trim().slice(1));

		state.cachedCategories = categories;
	}

	try {
		categories.forEach((category) => {
			const container = document.createElement("div");
			container.className = "play-container";

			const playButton = document.createElement("button");
			playButton.className = "play-button";
			playButton.innerHTML = `<i class="fa-solid fa-play"></i>`;

			playButton.addEventListener("click", (e) => {
				e.stopPropagation();

				// Remove emojis before speaking
				speechSynthesis.cancel();

				const cleanCategory = category.replace(
					/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu,
					''
				);

				const utterance = new SpeechSynthesisUtterance(cleanCategory);
				utterance.rate = 0.75;

				speechSynthesis.speak(utterance);
			});

			const categoryButton = document.createElement("button");
			categoryButton.className = "category-button";
			categoryButton.textContent = category;

			categoryButton.addEventListener("click", () => {
				state.cachedOriginalCategory = category;
				createSubcategories('', 'N');
			});

			container.appendChild(playButton);
			container.appendChild(categoryButton);
			categoriesDiv.appendChild(container);
		});

	} catch (error) {
		console.error("Error loading categories:", error);

	} finally {
		hideLoading();
	}

	// Regenerate Button Logic
	const regenerateButton = document.createElement("button");
	regenerateButton.className = "regenerate-button";

	regenerateButton.innerHTML = `
		<i class="fas fa-rotate-right icon-left" style="margin-right: 8px;"></i>
		Regenerate Categories
	`;

	regenerateButton.addEventListener("click", () => {
		let oldExclude = exclude ? exclude.split(",").map(e => e.trim()) : [];

		oldExclude = oldExclude.slice(-12); // limit to last 12 exclusions

		const newExclude = [...oldExclude, ...categories.map(c => c.trim())].join(", ");

		// Recursive call to regenerate with updated exclusion list
		createCategories(newExclude, 'N');
	});

	const regenerateContainer = document.createElement("div");
	regenerateContainer.className = "play-container";

	regenerateContainer.appendChild(regenerateButton);
	categoriesDiv.appendChild(regenerateContainer);
}
