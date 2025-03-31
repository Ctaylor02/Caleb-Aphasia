/**
 * File: js/forms/training/views/nameView.js
 * Description: Handles name input view in the training flow; allows submitting or skipping name.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state to store the user's name
import state from '../../../utils/state.js';

// Import next view logic (gender selection)
import { createGenderView } from './genderView.js';

// Import DOM utilities for showing/hiding elements
import * as dom from '../utils/dom.js';

/**
 * Sets up the name input screen, including event handlers for
 * submitting name via button or Enter key, and skipping the input.
 * 
 * @returns {void}
 */
export function createNameView() {
	const submitNameButton = document.getElementById("submit-name");
	const skipNameButton = document.getElementById("skip-name");
	const nameInput = document.getElementById("name-input");

	// Submit name when Enter is pressed inside the input
	nameInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			submitNameButton.click();
		}
	});

	// Submit name via button
	submitNameButton.onclick = () => {
		state.name = nameInput.value.trim();
		console.log("Name saved:", state.name);

		dom.hide(document.getElementById("name-section"));
		createGenderView();
	};

	// Skip name input
	skipNameButton.onclick = () => {
		console.log("Name skipped.");
		state.name = "";

		dom.hide(document.getElementById("name-section"));
		createGenderView();
	};
}
