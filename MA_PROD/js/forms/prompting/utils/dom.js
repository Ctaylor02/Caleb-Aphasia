/**
 * File: js/forms/prompting/utils/dom.js
 * Description: Provides DOM manipulation and view transition logic for each phase of the prompting module UI. (a little more intense than the global dom.js)
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */
 
 // Import original DOM utilities
import { show, hide, enable, disable } from '../../../utils/dom.js';

// Re-export original DOM utilities so they can be used from this dom
export * from '../../../utils/dom.js';

/**
 * Controls visibility of the prompting module's UI sections based on input flags.
 * 
 * @param {string} promptingStart - 'Y' to show the prompting start section, otherwise hides it.
 * @param {string} category - 'Y' to show the category section, otherwise hides it.
 * @param {string} subcategory - 'Y' to show the subcategory section, otherwise hides it.
 * @param {string} finalPrompts - 'Y' to show the final prompts section, otherwise hides it.
 * @returns {void}
 */
export function showSections(start, category, subcategory, finalPrompts) {
	if (start.toUpperCase() === 'Y') {
		show(document.getElementById("prompting-start-section"));
	} else {
		hide(document.getElementById("prompting-start-section"));
	}
		
	if (category.toUpperCase() === 'Y') {
		show(document.getElementById("category-section"));
	} else {
		hide(document.getElementById("category-section"));
	}
		
	if (subcategory.toUpperCase() === 'Y') {
		show(document.getElementById("subcategory-section"));
	} else {
		hide(document.getElementById("subcategory-section"));
	}
		
	if (finalPrompts.toUpperCase() === 'Y') {
		show(document.getElementById("final-prompts-section"));
	} else {
		hide(document.getElementById("final-prompts-section"));
	}
}

/**
 * Transitions the UI from the start phase to the details phase of prompting.
 * Enables the submit button and hides the initial phase container.
 * 
 * @returns {void}
 */
export function promptingStartPhase() {
	showSections('Y', 'N', 'N', 'N');

	enable(document.getElementById('prompting-submit-button'));
	hide(document.getElementById("prompting-start-phase"));
	show(document.getElementById("details-phase"));;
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
	document.querySelectorAll("#categories button").forEach(btn => disable(btn));
	disable(document.getElementById('prompting-submit-button'));
}
