/* =============================================================================
  File: nameView.js
  Path: js/forms/training/views/nameView.js
  Description: Manages name input and transitions back to training menu after submission.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the name input form and attaches handlers for submission and cancellation.
 * Updates shared state and transitions back to the main training menu.
 */
export function createNameView() {
	const nameSection = document.getElementById("training-name-section");
	if (!nameSection) {
		console.error("Missing #training-name-section — cannot render name view.");
		return;
	}

	// -------------------------
	// View HTML template
	// -------------------------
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

	// -------------------------
	// Element bindings
	// -------------------------
	const nameInput = document.getElementById("training-name-input");
	const submitNameButton = document.getElementById("training-submit-name");
	const cancelNameButton = document.getElementById("training-cancel-name");

	// Submit on Enter key
	nameInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			submitNameButton.click();
		}
	});

	// Submit and update global state
	submitNameButton.onclick = () => {
		state.name = nameInput.value.trim();
		console.log("Name saved:", state.name);
		returnToMenu();
	};

	// Cancel without saving
	cancelNameButton.onclick = () => {
		returnToMenu();
	};

	/**
	 * Hides the current view and returns to training menu.
	 */
	function returnToMenu() {
		dom.hide(nameSection);
		dom.show(document.getElementById("training-start-section"));
	}
}
