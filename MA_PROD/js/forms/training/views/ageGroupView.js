/**
 * File: js/forms/training/views/ageGroupView.js
 * Description: Handles age group selection with submission returning to the training menu.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store selected age group
import state from '../../../utils/state.js';

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

/**
 * Initializes and renders the age group selection view.
 * Adds a submit and cancel button to return to the menu after submission.
 */
export function createAgeGroupView() {
	const ageGroupSection = document.getElementById("training-age-group-section");

	// Populate UI with age group options and buttons with icons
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

	const ageButtons = ageGroupSection.querySelectorAll("button[data-age]");
	// Pre-populate by marking the button matching state.age as selected
	if (selectedAgeGroup) {
		ageButtons.forEach(button => {
			if (button.dataset.age === selectedAgeGroup) {
				button.classList.add('selected');
			}
		});
	}
	
	ageButtons.forEach(button => {
		button.onclick = () => {
			ageButtons.forEach(btn => btn.classList.remove('selected'));
			button.classList.add('selected');
			selectedAgeGroup = button.dataset.age;
		};
	});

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

	function returnToMenu() {
		dom.hide(ageGroupSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
