/**
 * File: js/forms/prompting/views/promptingView.js
 * Description: Initializes the prompting flow and binds event listeners for the prompting module UI.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import function to generate category buttons dynamically
import { createCategories } from './categoriesView.js';

// Import shared app state
import state from '../../../utils/state.js';

// Import DOM transition utilities for the prompting UI
import * as dom from '../utils/dom.js';

/**
 * Ensures the given callback runs after the DOM has loaded.
 * If the DOM is already ready, runs the callback immediately.
 * 
 * @param {Function} callback - The function to execute once the DOM is ready.
 * @returns {void}
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

// Main execution once DOM is ready
ready(() => {
	console.log('state.cachedTrainingData: ' + state.cachedTrainingData);

	const startButton = document.getElementById('prompting-start-button');

	if (startButton) {
		startButton.style.display = "block";

		startButton.addEventListener('click', () => {
			// Show the next phase of the prompting UI
			dom.promptingStartPhase();
		});
	} else {
		console.error("prompting-start-button button not found");
	}

	// Pre-fill the training input field with cached training data, if any
	document.getElementById('training-input').value = state.cachedTrainingData;
	// Pre-fill the conversation input field with cached conversation data, if any
	document.getElementById('conversation-input').value = state.cachedConversation;

	const submitButton = document.getElementById('prompting-submit-button');

	if (submitButton) {
		submitButton.addEventListener('click', async () => {
			// Limit conversation input to the last 512 characters
			const convoInput = document
				.getElementById('conversation-input')
				.value
				.slice(-512);
			
			state.cachedConversation = convoInput;

			const trainingInput = document.getElementById('training-input').value;

			state.cachedTrainingData = trainingInput;

			// Begin category selection phase
			await createCategories('', 'N');

			// Hide details phase, return to start screen
			document.getElementById("details-phase").style.display = "none";
			document.getElementById("prompting-start-phase").style.display = "block";
		});
	} else {
		console.error("prompting-submit-button button not found");
	}
});
