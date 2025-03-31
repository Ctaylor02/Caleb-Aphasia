/**
 * File: js/forms/prompting/utils/dom.js
 * Description: Provides DOM manipulation and view transition logic for each phase of the prompting module UI.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

/**
 * Controls visibility of the prompting module's UI sections based on input flags.
 * 
 * @param {string} promptingStart - 'Y' to show the prompting start section, otherwise hides it.
 * @param {string} category - 'Y' to show the category section, otherwise hides it.
 * @param {string} subcategory - 'Y' to show the subcategory section, otherwise hides it.
 * @param {string} finalPrompts - 'Y' to show the final prompts section, otherwise hides it.
 * @returns {void}
 */
export function showSections(promptingStart, category, subcategory, finalPrompts) {
	document.getElementById("prompting-start-section").style.display =
		promptingStart.toUpperCase() === 'Y' ? "block" : "none";

	document.getElementById("category-section").style.display =
		category.toUpperCase() === 'Y' ? "block" : "none";

	document.getElementById("subcategory-section").style.display =
		subcategory.toUpperCase() === 'Y' ? "block" : "none";

	document.getElementById("final-prompts-section").style.display =
		finalPrompts.toUpperCase() === 'Y' ? "block" : "none";
}

/**
 * Transitions the UI from the start phase to the details phase of prompting.
 * Enables the submit button and hides the initial phase container.
 * 
 * @returns {void}
 */
export function promptingStartPhase() {
	showSections('Y', 'N', 'N', 'N');

	document.getElementById('prompting-submit-button').disabled = false;

	document.getElementById("prompting-start-phase").style.display = "none";

	document.getElementById("details-phase").style.display = "block";
}

/**
 * Transitions the UI to the category selection phase.
 * 
 * @returns {void}
 */
export function categoryPhase() {
	showSections('N', 'Y', 'N', 'N');
}

/**
 * Transitions the UI to the subcategory selection phase.
 * 
 * @returns {void}
 */
export function subcategoryPhase() {
	showSections('N', 'N', 'Y', 'N');
}

/**
 * Transitions the UI to the final prompt display phase.
 * Disables category selection buttons and the submit button.
 * 
 * @returns {void}
 */
export function finalPromptPhase() {
	showSections('N', 'N', 'N', 'Y');

	// Disable all category buttons to prevent further input
	document.querySelectorAll("#categories button").forEach(btn => btn.disabled = true);

	document.getElementById('prompting-submit-button').disabled = true;
}
