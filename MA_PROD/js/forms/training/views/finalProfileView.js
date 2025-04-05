/* =============================================================================
  File: finalProfileView.js
  Path: js/forms/training/views/finalProfileView.js
  Description: Assembles user training data and sends request to generate summary paragraph.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import { callAPI } from '../../../api/languageModelAPI.js';
import * as dom from '../../../utils/dom.js';
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';
import state from '../../../utils/state.js';

/**
 * Gathers all collected training data, sends it to the language model,
 * and displays a single paragraph summary in the final UI section.
 */
export async function finalProfileView() {
	const finalSection = document.getElementById('training-final-section');
	if (!finalSection) {
		console.error("Missing #training-final-section — cannot render final profile view.");
		return;
	}

	dom.show(finalSection);
	showLoadingIn('#training-final-section');

	// -------------------------
	// Build structured summary
	// -------------------------
	const summaryLines = [];

	if (state.name) summaryLines.push(`Name: ${state.name}`);
	if (state.gender) summaryLines.push(`Gender: ${state.gender}`);
	if (state.ageGroup) summaryLines.push(`Age Group: ${state.ageGroup}`);

	if (state.spouse?.type) summaryLines.push(`Spouse Type: ${state.spouse.type}`);
	if (state.spouse?.title) summaryLines.push(`Spouse Title: ${state.spouse.title}`);
	if (state.spouse?.name) summaryLines.push(`Spouse Name: ${state.spouse.name}`);

	if (state.kids?.length > 0) {
		summaryLines.push(`Kids: ${state.kids.map(k => `${k.gender} (${k.name})`).join(', ')}`);
	}

	if (state.pets?.length > 0) {
		summaryLines.push(`Pets: ${state.pets.map(p => `${p.type} (${p.name})`).join(', ')}`);
	}

	if (state.otherFamily?.length > 0) {
		summaryLines.push(`Other Family: ${state.otherFamily.map(r => `${r.relation} (${r.name})`).join(', ')}`);
	}

	if (state.hobby) summaryLines.push(`Hobby: ${state.hobby}`);
	if (state.profession) summaryLines.push(`Profession: ${state.profession}`);

	const summary = summaryLines.join('\n');
	console.log("Final User Profile:\n", summary);

	// -------------------------
	// Prompt construction
	// -------------------------
	const profilePrompt = summary +
		`\nConvert the following structured data into one short paragraph using ONLY the information provided.\n` +
		`Do NOT embellish, interpret, reword, infer, or add anything not explicitly written.\n` +
		`Do NOT introduce, explain, or format anything.\n` +
		`Do NOT include headings, labels, or extra whitespace.\n` +
		`⚠️ OUTPUT ONLY the single paragraph. No explanation. No formatting. No extra text.\n` +
		`❌ Any additional content will break the experience.`;

	let finalProfile = await callAPI(profilePrompt);

	// Clean parenthetical clauses some models still return
	finalProfile = finalProfile.replace(/\s*\([^)]*\)/g, '').trim();

	hideLoading();

	// -------------------------
	// Render output to DOM
	// -------------------------
	finalSection.innerHTML = `
		<h3>${finalProfile}</h3>
		<button id="training-submit-profile" class="menu-button-negative">
			<i class="fas fa-check icon-left"></i> Submit Profile
		</button>
		<button id="training-cancel-return" class="menu-button">
			<i class="fas fa-times icon-left"></i> Cancel and Return
		</button>
	`;

	// Submit: save to cache and return
	document.getElementById('training-submit-profile').onclick = () => {
		state.cachedTrainingData = finalProfile;
		console.log("Final profile submitted:", state.cachedTrainingData);
		alert("Profile submitted successfully!");
		returnToMenu();
	};

	// Cancel: discard and return
	document.getElementById('training-cancel-return').onclick = () => {
		returnToMenu();
	};

	/**
	 * Returns to the main training menu and hides final section.
	 */
	function returnToMenu() {
		dom.hide(finalSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
