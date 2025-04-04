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
 * Initializes the application by calling the language model API with a test prompt.
 * Displays loading animation while waiting for the response and sets up UI state accordingly.
 * 
 * @returns {Promise<void>} - Nothing returned explicitly, side-effects on DOM and console.
 */
async function initAPI() {
	console.log("initAPI started");

	showLoadingIn('#loading-section'); // Show loading animation in designated section

	try {
		const response = await callAPI('Hello.'); // Initial API check with greeting prompt

		if (!response) {
			throw new Error(`API initialization failed`);
		}
		
		console.log("API initialized:", response);

		// Show main menu after successful API call
		document.getElementById("main-menu-section").style.display = "block";

	} catch (error) {
		console.error("Error initializing API:", error);

		// Disable button and show error message on failure
		document.getElementById("prompting-module-button").disabled = true;
		document.getElementById("main-menu-error").textContent = "Error, try again later";

	} finally {
		hideLoading(); // Always hide loading screen at the end
	}
}

/**
 * Navigates to the training module when its button is clicked.
 * 
 * @returns {void}
 */
function onTrainingModuleButtonClick() {
	window.location.href = "/pages/training.html";
}

/**
 * Navigates to the listening module when its button is clicked.
 * 
 * @returns {void}
 */
function onListeningModuleButtonClick() {
	window.location.href = "/pages/listening.html";
}

/**
 * Navigates to the prompting module when its button is clicked.
 * 
 * @returns {void}
 */
function onPromptingModuleButtonClick() {
	window.location.href = "/pages/prompting.html";
}

/**
 * Navigates to the account module when its button is clicked.
 * 
 * @returns {void}
 */
function onAccountModuleButtonClick() {
	window.location.href = "/pages/account.html";
}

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

// Run initialization logic and wire up button event listeners once DOM is ready
ready(() => {
	initAPI();

	document
		.getElementById("training-module-button")
		.addEventListener("click", onTrainingModuleButtonClick);

	document
		.getElementById("listening-module-button")
		.addEventListener("click", onListeningModuleButtonClick);

	document
		.getElementById("prompting-module-button")
		.addEventListener("click", onPromptingModuleButtonClick);

	document
		.getElementById("account-module-button")
		.addEventListener("click", onAccountModuleButtonClick);
});
