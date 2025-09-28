/* =============================================================================
  File: homeView.js
  Path: js/forms/home/views/homeView.js
  Description: Initializes the home page, checks API connectivity, and binds navigation buttons.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import { callAPI } from '../../../api/languageModelAPI.js';

/**
 * Ensures a callback runs after the DOM is fully loaded.
 *
 * @param {Function} callback - The function to run once the DOM is ready.
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

/**
 * Initializes the home screen by testing the model connection.
 * Sends a basic prompt to the language model to confirm it's reachable.
 *
 * @returns {Promise<void>}
 */
async function initAPI() {
	console.log("initAPI started");

	try {
		// This is a warm-up prompt to test if the model is responding
		const response = await callAPI('Hello.');

		if (!response) {
			throw new Error("API initialization failed");
		}

		console.log("API initialized:", response);

	} catch (error) {
		console.error("Error initializing API:", error);
	}
}

// Initialize app once the DOM is fully loaded
ready(() => {
	initAPI();
});
