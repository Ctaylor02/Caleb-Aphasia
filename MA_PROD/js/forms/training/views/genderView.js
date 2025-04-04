/**
 * File: js/forms/training/views/genderView.js
 * Description: Handles gender selection with submission returning to the training menu.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store gender selection
import state from '../../../utils/state.js';

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

/**
 * Initializes and renders the gender selection view.
 * Adds a submit button to return to the menu after submission.
 */
export function createGenderView() {
	const genderSection = document.getElementById("training-gender-section");

	// Populate gender selection UI with icons for submit and cancel buttons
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

	const genderButtons = genderSection.querySelectorAll("button[data-gender]");
	// Pre-populate by marking the button matching state.gender as selected
	if (selectedGender) {
		genderButtons.forEach(button => {
			if (button.dataset.gender === selectedGender) {
				button.classList.add('selected');
			}
		});
	}

	genderButtons.forEach(button => {
		button.onclick = () => {
			genderButtons.forEach(btn => btn.classList.remove('selected'));
			button.classList.add('selected');
			selectedGender = button.dataset.gender;
		};
	});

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

	function returnToMenu() {
		dom.hide(genderSection);
		dom.show(document.getElementById("training-start-section"));
	}
}