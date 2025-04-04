/**
 * File: js/utils/dom.js
 * Description: Utility functions for showing and hiding DOM elements.
 * Author: Samuel Petrarca
 * Date: 04/04/2025
 */

/**
 * Hides a DOM element by adding the "hidden" class.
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
 */
export function toggle(element, condition) {
	if (condition) {
		show(element);
	} else {
		hide(element);
	}
}

/**
 * Disables a DOM element by setting its "disabled" property to true
 * and adding a "disabled" class for styling (optional).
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
 * Enables a DOM element by setting its "disabled" property to false
 * and removing the "disabled" class.
 * 
 * @param {HTMLElement} element - The element to enable.
 * @returns {void}
 */
export function enable(element) {
	if (element) {
		element.disabled = false;
	}
}