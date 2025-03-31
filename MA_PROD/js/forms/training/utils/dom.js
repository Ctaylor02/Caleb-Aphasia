/**
 * File: js/forms/training/utils/dom.js
 * Description: Utility functions for showing and hiding DOM elements in the training module.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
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
