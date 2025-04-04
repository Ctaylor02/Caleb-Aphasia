/**
 * File: js/forms/training/views/nameView.js
 * Description: Handles name input with submission returning to the training menu.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store the user's name
import state from '../../../utils/state.js';

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

/**
 * Initializes and renders the name input view.
 * Adds a submit and a cancel button to return to the menu after submission.
 */
export function createNameView() {
	const nameSection = document.getElementById("training-name-section");

	nameSection.innerHTML = `
		<h2>Enter your name</h2>
		<textarea id="training-name-input" placeholder="Enter your name..." rows="1">${state.name || ""}</textarea>
		<div>
			<button id="training-submit-name" class="menu-button-negative">
				<i class="fas fa-check icon-left"></i> Submit and Return
			</button>
			<button id="training-cancel-name" class="menu-button">
				<i class="fas fa-times icon-left"></i> Cancel and Return
			</button>
		</div>
	`;

	dom.show(nameSection);

	const nameInput = document.getElementById("training-name-input");
	const submitNameButton = document.getElementById("training-submit-name");
	const cancelNameButton = document.getElementById("training-cancel-name");

	// Submit name when Enter is pressed inside the input
	nameInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			submitNameButton.click();
		}
	});

	submitNameButton.onclick = () => {
		state.name = nameInput.value.trim();
		console.log("Name saved:", state.name);
		returnToMenu();
	};

	cancelNameButton.onclick = () => {
		returnToMenu();
	};

	function returnToMenu() {
		dom.hide(nameSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
