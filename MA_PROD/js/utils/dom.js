/* =============================================================================
  File: dom.js
  Path: js/utils/dom.js
  Description: Global DOM manipulation helpers: show, hide, enable, disable, and toggle.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

/**
 * Hides a DOM element by adding the "hidden" class.
 * Requires `.hidden { display: none; }` in CSS.
 * 
 * @param {HTMLElement} element - The element to hide.
 * @returns {void}
 */
export function hide(element) {
	if (element) {
		element.classList.add("hidden");
	}
}

/**
 * Shows a DOM element by removing the "hidden" class.
 * 
 * @param {HTMLElement} element - The element to show.
 * @returns {void}
 */
export function show(element) {
	if (element) {
		element.classList.remove("hidden");
	}
}

/**
 * Toggles visibility of an element based on a condition.
 *
 * @param {HTMLElement} element - The DOM element to toggle.
 * @param {boolean} condition - If true, element is shown; if false, element is hidden.
 * @returns {void}
 */
export function toggle(element, condition) {
	if (condition) {
		show(element);
	} else {
		hide(element);
	}
}

/**
 * Disables a DOM element, preventing interaction and optionally changing appearance.
 * 
 * @param {HTMLElement} element - The element to disable.
 * @returns {void}
 */
export function disable(element) {
	if (element) {
		element.disabled = true;
	}
}

/**
 * Enables a DOM element for interaction.
 * 
 * @param {HTMLElement} element - The element to enable.
 * @returns {void}
 */
export function enable(element) {
	if (element) {
		element.disabled = false;
	}
}
