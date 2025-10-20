/* =============================================================================
  File: dom.js
  Path: js/forms/prompting/utils/dom.js
  Description: Extends base dom.js for the prompting module.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

// Import base DOM utilities from global utils
import { show, hide, enable, disable } from '../../../utils/dom.js';

// Re-export base DOM functions so other modules can import them from here
export * from '../../../utils/dom.js';

/**
 * Shows or hides each section of the prompting UI based on provided flags.
 *
 * @param {string} start - 'Y' to show the prompting-start section
 * @param {string} category - 'Y' to show the category selection section
 * @param {string} subcategory - 'Y' to show the subcategory selection section
 * @param {string} finalPrompts - 'Y' to show the final prompts section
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
 * Transitions from the initial start phase to the details input phase.
 * Also enables the submit button and hides the intro container.
 */
export function promptingStartPhase() {
	showSections('Y', 'N', 'N', 'N');

	enable(document.getElementById('prompting-submit-button'));
	hide(document.getElementById("prompting-start-phase"));
	show(document.getElementById("details-phase"));
}

/**
 * Displays the category selection phase only.
 */
export function categoryPhase() {
	showSections('N', 'Y', 'N', 'N');
}

/**
 * Displays the subcategory selection phase only.
 */
export function subcategoryPhase() {
	showSections('N', 'N', 'Y', 'N');
}

/**
 * Displays the final prompts UI and disables prior controls.
 * Prevents further category selection or prompt regeneration.
 */
export function finalPromptPhase() {
	showSections('N', 'N', 'N', 'Y');

	// Lock category buttons and disable submit
	document.querySelectorAll("#categories button").forEach(btn => disable(btn));
	disable(document.getElementById('prompting-submit-button'));
}
