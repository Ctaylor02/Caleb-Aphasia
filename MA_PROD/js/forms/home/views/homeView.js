/**
 * File: js/forms/home/views/homeView.js
 * Description: Initializes the home view (formerly mainmenu.js), sets up the initial API call,
 *              and wires up navigation buttons for training, listening, and prompting modules.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import loading screen utility functions
import { showLoadingIn, hideLoading } from '../../../utils/loading.js';

// Import the API calling function for interacting with the language model
import { callAPI } from '../../../api/languageModelAPI.js';

/**
 * Runs the provided callback once the DOM is fully loaded.
 * Ensures the code executes even if DOMContentLoaded has already fired.
 * 
 * @param {Function} callback - The function to run once the DOM is ready.
 * @returns {void}
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback(); // DOM is already loaded
	} else {
		document.addEventListener("DOMContentLoaded", callback); // Wait for DOM to finish loading
	}
}

/**
 * Initializes the application by calling the language model API with a test prompt.
 * Displays loading animation while waiting for the response and sets up UI state accordingly.
 * 
 * @returns {Promise<void>} - Nothing returned explicitly, side-effects on DOM and console.
 */
async function initAPI() {
	console.log("initAPI started");

	try {
		const response = await callAPI('Hello.'); // Initial API check with greeting prompt

		if (!response) {
			throw new Error(`API initialization failed`);
		}
		
		console.log("API initialized:", response);

	} catch (error) {
		console.error("Error initializing API:", error);

	}
}

// Run initialization logic and wire up button event listeners once DOM is ready
ready(() => {
	initAPI();
});
