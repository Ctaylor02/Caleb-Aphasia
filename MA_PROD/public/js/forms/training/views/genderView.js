/* =============================================================================
  File: genderView.js
  Path: js/forms/training/views/genderView.js
  Description: Renders gender selection buttons and handles submission back to menu.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the gender selection UI and attaches button handlers.
 * Selected value is saved to state and view returns to training menu.
 */
export function createGenderView() {
	const genderSection = document.getElementById("training-gender-section");
	if (!genderSection) {
		console.error("Missing #training-gender-section — cannot render gender view.");
		return;
	}

	// -------------------------
	// View HTML template
	// -------------------------
	genderSection.innerHTML = `
		<h2>Select your gender</h2>
		<button data-gender="Male" class="category-button">👨 Male</button>
		<button data-gender="Female" class="category-button">👩 Female</button>
		<button data-gender="Other" class="category-button">⚧ Other</button>
		<div>
			<button id="training-submit-gender" class="menu-button-negative">
				<i class="fas fa-check icon-left"></i> Submit and Return
			</button>
			<button id="training-cancel-gender" class="menu-button">
				<i class="fas fa-times icon-left"></i> Cancel and Return
			</button>
		</div>
	`;

	dom.show(genderSection);

	let selectedGender = state.gender;

	// -------------------------
	// Gender button selection logic
	// -------------------------
	const genderButtons = genderSection.querySelectorAll("button[data-gender]");

	// If state already has a value, mark the matching button as selected
	if (selectedGender) {
		genderButtons.forEach(button => {
			if (button.dataset.gender === selectedGender) {
				button.classList.add('selected');
			}
		});
	}

	// Toggle selection state on click
	genderButtons.forEach(button => {
		button.onclick = () => {
			genderButtons.forEach(btn => btn.classList.remove('selected'));
			button.classList.add('selected');
			selectedGender = button.dataset.gender;
		};
	});

	// -------------------------
	// Submit & cancel logic
	// -------------------------
	const submitGenderButton = document.getElementById("training-submit-gender");
	const cancelGenderButton = document.getElementById("training-cancel-gender");

	submitGenderButton.onclick = () => {
		if (selectedGender) {
			state.gender = selectedGender;
			console.log("Gender saved:", state.gender);
		}
		returnToMenu();
	};

	cancelGenderButton.onclick = () => {
		returnToMenu();
	};

	/**
	 * Returns to the main training menu and hides this view.
	 */
	function returnToMenu() {
		dom.hide(genderSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
