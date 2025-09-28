/* =============================================================================
  File: ageGroupView.js
  Path: js/forms/training/views/ageGroupView.js
  Description: Displays age group options and handles selected value return.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the age group selection UI and saves the user's choice to global state.
 * Includes submit and cancel actions to return to the main training menu.
 */
export function createAgeGroupView() {
	const ageGroupSection = document.getElementById("training-age-group-section");
	if (!ageGroupSection) {
		console.error("Missing #training-age-group-section — cannot render age group view.");
		return;
	}

	// -------------------------
	// View HTML template
	// -------------------------
	ageGroupSection.innerHTML = `
		<h2>Select your age group</h2>
		<button class="category-button" data-age="Child">🧒 Child</button>
		<button class="category-button" data-age="Young Adult">🧑 Young Adult</button>
		<button class="category-button" data-age="Adult">🧔 Adult</button>
		<button class="category-button" data-age="Senior">🧓 Senior</button>
		<div>
			<button id="training-submit-age-group" class="menu-button-negative">
				<i class="fas fa-check icon-left"></i> Submit and Return
			</button>
			<button id="training-cancel-age-group" class="menu-button">
				<i class="fas fa-times icon-left"></i> Cancel and Return
			</button>
		</div>
	`;

	dom.show(ageGroupSection);

	let selectedAgeGroup = state.ageGroup;

	// -------------------------
	// Preselect existing value
	// -------------------------
	const ageButtons = ageGroupSection.querySelectorAll("button[data-age]");

	if (selectedAgeGroup) {
		ageButtons.forEach(button => {
			if (button.dataset.age === selectedAgeGroup) {
				button.classList.add('selected');
			}
		});
	}

	// -------------------------
	// Toggle selection state
	// -------------------------
	ageButtons.forEach(button => {
		button.onclick = () => {
			ageButtons.forEach(btn => btn.classList.remove('selected'));
			button.classList.add('selected');
			selectedAgeGroup = button.dataset.age;
		};
	});

	// -------------------------
	// Submission & cancellation
	// -------------------------
	const submitAgeGroupButton = document.getElementById("training-submit-age-group");
	const cancelAgeGroupButton = document.getElementById("training-cancel-age-group");

	submitAgeGroupButton.onclick = () => {
		if (selectedAgeGroup) {
			state.ageGroup = selectedAgeGroup;
			console.log("Age group saved:", state.ageGroup);
		}
		returnToMenu();
	};

	cancelAgeGroupButton.onclick = () => {
		returnToMenu();
	};

	/**
	 * Returns to the main training menu and hides this view.
	 */
	function returnToMenu() {
		dom.hide(ageGroupSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
