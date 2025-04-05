/* =============================================================================
  File: promptingView.js
  Path: js/forms/prompting/views/promptingView.js
  Description: Main controller for the prompting UI; initializes data input and category flow.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import { createCategories } from './categoriesView.js';
import state from '../../../utils/state.js';
import * as dom from '../utils/dom.js';

/**
 * Ensures the given callback runs after the DOM has loaded.
 *
 * @param {Function} callback - The function to execute once the DOM is ready.
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

// -------------------------------------------
// Main initialization logic for Prompting UI
// -------------------------------------------
ready(() => {
	console.log('state.cachedTrainingData: ' + state.cachedTrainingData);

	// SETUP: Prompting start button
	const startButton = document.getElementById('prompting-start-button');

	if (startButton) {
		dom.show(startButton);
		startButton.addEventListener('click', () => {
			// Transition to phase where training + convo fields are shown
			dom.promptingStartPhase();
		});
	} else {
		console.error("prompting-start-button button not found");
	}

	// SETUP: Pre-fill form fields from cached state (if returning user)
	document.getElementById('training-input').value = state.cachedTrainingData;
	document.getElementById('conversation-input').value = state.cachedConversation;

	// SETUP: Submit handler to begin category generation
	const submitButton = document.getElementById('prompting-submit-button');

	if (submitButton) {
		submitButton.addEventListener('click', async () => {
			// Limit convo to last 512 chars and cache it
			const convoInput = document
				.getElementById('conversation-input')
				.value
				.slice(-512);
			state.cachedConversation = convoInput;

			// Cache training data
			const trainingInput = document.getElementById('training-input').value;
			state.cachedTrainingData = trainingInput;

			// Begin category selection process
			await createCategories('', 'N');

			// Transition UI back to category screen
			dom.hide(document.getElementById("details-phase"));
			dom.show(document.getElementById("prompting-start-phase"));
		});
	} else {
		console.error("prompting-submit-button button not found");
	}
});
