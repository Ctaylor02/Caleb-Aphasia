/**
 * File: js/forms/training/views/genderView.js
 * Description: Renders gender selection options and transitions to the age group view.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store gender selection
import state from '../../../utils/state.js';

// Import next view logic (age group selection)
import { createAgeGroupView } from './ageGroupView.js';

// Import DOM utilities
import * as dom from '../utils/dom.js';

/**
 * Displays gender selection buttons and handles user selection.
 * 
 * @returns {void}
 */
export function createGenderView() {
	const genderSection = document.getElementById("gender-section");

	// Populate gender selection UI
	genderSection.innerHTML = `
		<h2>Select your gender</h2>
		<button data-gender="Male" class="category-button">👨 Male</button>
		<button data-gender="Female" class="category-button">👩 Female</button>
		<button data-gender="Other" class="category-button">⚧ Other</button>
	`;

	dom.show(genderSection);

	// Handle gender button click
	genderSection.onclick = e => {
		if (e.target.matches("button")) {
			state.gender = e.target.dataset.gender;
			console.log("Gender saved:", state.gender);

			dom.hide(genderSection);
			createAgeGroupView();
		}
	};
}
