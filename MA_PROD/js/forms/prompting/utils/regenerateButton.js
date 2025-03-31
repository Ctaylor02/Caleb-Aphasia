/**
 * File: js/forms/prompting/utils/regenerateButton.js
 * Description: Utility to set up the regenerate button functionality by attaching an event listener.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

/**
 * Attaches a click event listener to a provided regenerate button element.
 * 
 * @param {HTMLElement} buttonElement - The DOM element representing the regenerate button.
 * @param {Function} onClick - The callback function to be executed when the button is clicked.
 * @returns {void}
 */
export default function setupRegenerateButton(buttonElement, onClick) {
	if (buttonElement) {
		buttonElement.addEventListener('click', onClick); // Bind the click event to the handler
	}
}
