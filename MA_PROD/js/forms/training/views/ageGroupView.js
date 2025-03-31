/**
 * File: js/forms/training/views/ageGroupView.js
 * Description: Renders age group selection buttons and transitions to the family view.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store selected age group
import state from '../../../utils/state.js';

// Import next view logic (family information input)
import { createFamilyView } from './familyView.js';

// Import DOM utilities
import * as dom from '../utils/dom.js';

/**
 * Displays age group selection buttons and handles user selection.
 * 
 * @returns {void}
 */
export function createAgeGroupView() {
	const ageGroupSection = document.getElementById("age-group-section");

	// Populate UI with age group options
	ageGroupSection.innerHTML = `
		<h2>Age Group?</h2>
		<button class="category-button" data-age="Child">🧒 Child</button>
		<button class="category-button" data-age="Young Adult">🧑 Young Adult</button>
		<button class="category-button" data-age="Adult">🧔 Adult</button>
		<button class="category-button" data-age="Senior">🧓 Senior</button>
	`;

	dom.show(ageGroupSection);

	// Handle age selection
	ageGroupSection.onclick = e => {
		if (e.target.matches("button[data-age]")) {
			state.ageGroup = e.target.dataset.age;
			console.log("Age group saved:", state.ageGroup);

			dom.hide(ageGroupSection);
			createFamilyView();
		}
	};
}
