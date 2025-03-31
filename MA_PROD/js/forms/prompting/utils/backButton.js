/**
 * File: js/forms/prompting/utils/backButton.js
 * Description: Utility to set up the back button functionality by attaching an event listener.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

/**
 * Attaches a click event listener to a provided back button element.
 * 
 * @param {HTMLElement} buttonElement - The DOM element representing the back button.
 * @param {Function} onClick - The callback function to be executed when the button is clicked.
 * @returns {void}
 */
export default function setupBackButton(buttonElement, onClick) {
	if (buttonElement) {
		buttonElement.addEventListener('click', onClick); // Bind the click event to the handler
	}
}
