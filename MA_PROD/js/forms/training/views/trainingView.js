/**
 * File: js/forms/training/views/trainingView.js
 * Description: Initializes the training view, waits for DOM readiness, and sets up event handling
 *              to transition from the start screen to the name entry screen.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import DOM manipulation utilities for show/hide transitions
import * as dom from '../utils/dom.js';

// Import function to initialize the name input view
import { createNameView } from './nameView.js';

/**
 * Ensures a callback runs after the DOM has fully loaded.
 * If already loaded, the callback executes immediately.
 * 
 * @param {Function} callback - Function to run when the DOM is ready.
 * @returns {void}
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

// Initialize training view when DOM is ready
ready(() => {
	console.log("Training view DOM loaded");

	const startButton = document.getElementById("start-button");

	if (startButton) {
		dom.show(startButton);

		startButton.addEventListener("click", () => {
			const trainingViewSection = document.getElementById("start-section");
			const nameViewSection = document.getElementById("name-section");

			console.log("Start button clicked");

			dom.hide(trainingViewSection);
			dom.show(nameViewSection);

			createNameView(); // Initialize the next view in the training flow
		});
	} else {
		console.error("Start button not found in training view.");
	}
});
