/**
 * File: js/forms/training/views/finalProfileView.js
 * Description: Gathers user-provided training data, generates a single-paragraph summary using the language model,
 *              and displays the final profile before transitioning to the prompting phase.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import API caller to communicate with the language model
import { callAPI } from '../../../api/languageModelAPI.js';

// Import DOM utility functions for visibility control
import * as dom from '../utils/dom.js';

// Import functions to show and hide loading animations
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';

// Import global state to access cached user input
import state from '../../../utils/state.js';

/**
 * Builds a structured text summary of all gathered user training information,
 * prompts the language model to condense it into a clean paragraph,
 * and displays it in the final profile section.
 * 
 * @returns {Promise<void>}
 */
export async function finalProfileView() {
	const finalSection = document.getElementById('final-section');

	dom.show(finalSection);

	showLoadingIn('#final-section');

	const summaryLines = [];

	// Add basic user info if available
	if (state.name) summaryLines.push(`Name: ${state.name}`);
	if (state.gender) summaryLines.push(`Gender: ${state.gender}`);
	if (state.ageGroup) summaryLines.push(`Age Group: ${state.ageGroup}`);

	// Add spouse info if any part is defined
	if (state.spouse?.type) summaryLines.push(`Spouse Type: ${state.spouse.type}`);
	if (state.spouse?.title) summaryLines.push(`Spouse Title: ${state.spouse.title}`);
	if (state.spouse?.name) summaryLines.push(`Spouse Name: ${state.spouse.name}`);

	// List kids as "Gender (Name)" entries
	if (state.kids?.length > 0) {
		summaryLines.push(
			`Kids: ${state.kids.map(k => `${k.gender} (${k.name})`).join(', ')}`
		);
	}

	// List pets as "Type (Name)" entries
	if (state.pets?.length > 0) {
		summaryLines.push(
			`Pets: ${state.pets.map(p => `${p.type} (${p.name})`).join(', ')}`
		);
	}

	// List other family members as "Relation (Name)" entries
	if (state.otherFamily?.length > 0) {
		summaryLines.push(
			`Other Family: ${state.otherFamily.map(r => `${r.relation} (${r.name})`).join(', ')}`
		);
	}

	// Add hobby and profession if set
	if (state.hobby) summaryLines.push(`Hobby: ${state.hobby}`);
	if (state.profession) summaryLines.push(`Profession: ${state.profession}`);

	// Combine all summary lines into a newline-delimited string
	const summary = summaryLines.join('\n');

	console.log("Final User Profile:\n", summary);

	// Construct the language model prompt with strict formatting rules
	const profilePrompt = summary +
		'\nConvert the following structured data into a single short paragraph with no embellishment, no added interpretation, and no extra information—only use what is provided. ' +
		'Do not explain, do not introduce, do not format, do not add anything before or after the paragraph. Just output the paragraph and nothing else. ' +
		'OUTPUT ONLY THE SHORT PARAGRAPH AND NO EXPLANATION OR ADDITIONAL FORMATTING.';

	// Get the generated paragraph from the language model
	let finalProfile = await callAPI(profilePrompt);

	// Remove notes or explanations left by some models (especially ones using parentheses)
	finalProfile = finalProfile.replace(/\s*\([^)]*\)/g, '').trim();

	// Cache the profile string for future use
	state.cachedTrainingData = finalProfile;

	hideLoading();

	// Inject the final paragraph and transition button into the DOM
	finalSection.innerHTML = `
		<h3>${finalProfile}</h3>
		<button class="menu-button" onclick="location.href='/pages/listening.html'">
			<i class="fas fa-microphone-lines icon-left"></i> Go to listening module
		</button>
		<button class="menu-button" onclick="location.href='/pages/prompting.html'">
			<i class="fas fa-comment-dots icon-left"></i> Go to prompting module
		</button>
	`;
}
