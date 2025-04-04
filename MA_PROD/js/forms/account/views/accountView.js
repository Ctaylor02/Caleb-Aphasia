/**
 * File: js/forms/account/views/accountView.js
 * Description: Initializes the account view, waits for DOM readiness, and sets up event handling
 *              to handle login based on predefined usernames. If the username matches "harrypotter" or "ricksanchez",
 *              training data is set accordingly and the login fields are hidden with a success message displayed.
 *              Otherwise, a login failed message is shown.
 * Author: Samuel Petrarca
 * Date: 04/04/2025
 */

// Import DOM manipulation utilities for show/hide transitions
import * as dom from '../../../utils/dom.js';

// Import global state to access cached user input
import state from '../../../utils/state.js';

/**
 * Ensures a callback runs after the DOM has fully loaded.
 * If already loaded, the callback executes immediately.
 * 
 * @param {Function} callback - Function to run when the DOM is ready.
 * @returns {void}
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

// Initialize account view when DOM is ready
ready(() => {
	console.log("account view DOM loaded");

	const loginButton = document.getElementById("account-login-button");
	const usernameInput = document.getElementById("account-username");
	const passwordInput = document.getElementById("account-password");
	const accountSection = document.getElementById("account-section");

	// Add event listeners to trigger login when Enter is pressed in the username or password fields.
	[usernameInput, passwordInput].forEach(input => {
		if (input) {
			input.addEventListener("keyup", (event) => {
				if (event.key === "Enter") {
					event.preventDefault();
					loginButton.click();
				}
			});
		}
	});

	if (loginButton && usernameInput && passwordInput && accountSection) {
		loginButton.addEventListener("click", () => {		
			const username = usernameInput.value.trim();

			// Check if username matches one of the pre-defined users
			if (username.toLowerCase() === "harrypotter") {
				console.log("Login successful for", username);
				
				// Remove any existing login message
				const failedMsg = document.getElementById("login-failed-message");
				const prevSuccessMsg = document.getElementById("login-successful-message");
				if (failedMsg) {
					failedMsg.remove();
				}
				if (prevSuccessMsg) {
					prevSuccessMsg.remove();
				}

				// Display login successful message
				const successMessage = document.createElement("p");
				successMessage.textContent = "Login Successful for Harry Potter";
				successMessage.id = "login-successful-message";
				successMessage.style.color = "green";
				accountSection.appendChild(successMessage);

				// Execute the function to set the training state variables
				setTrainingState(username);
				
			} else if (username.toLowerCase() === "ricksanchez") {
				console.log("Login successful for", username);
				
				// Remove any existing login message
				const failedMsg = document.getElementById("login-failed-message");
				const prevSuccessMsg = document.getElementById("login-successful-message");
				if (failedMsg) {
					failedMsg.remove();
				}
				if (prevSuccessMsg) {
					prevSuccessMsg.remove();
				}

				// Display login successful message
				const successMessage = document.createElement("p");
				successMessage.textContent = "Login Successful for Rick Sanchez";
				successMessage.id = "login-successful-message";
				successMessage.style.color = "green";
				accountSection.appendChild(successMessage);

				// Execute the function to set the training state variables
				setTrainingState(username);

			} else {
				console.log("Login failed for", username);
				// Display login failed message
				let failedMsg = document.getElementById("login-failed-message");
				if (!failedMsg) {
					failedMsg = document.createElement("p");
					failedMsg.id = "login-failed-message";
					failedMsg.style.color = "red";
					accountSection.appendChild(failedMsg);
				}
				failedMsg.textContent = "Login Failed. Please try again.";

				// Wipe training variables on unsuccessful login
				setTrainingState(username);
			}
		});
	} else {
		console.error("Required login elements not found in account view.");
	}
});

/**
 * Sets training state variables based on the provided username.
 * If the username is "harrypotter", it sets training data for Harry Potter.
 * If the username is "ricksanchez", it sets training data for Rick Sanchez.
 *
 * @param {string} username - The username to set training data for.
 * @returns {void}
 */
function setTrainingState(username) {
	if (username.toLowerCase() === "harrypotter") {
		// Basic user information for Harry Potter
		state.name = "Harry Potter";         // User's name
		state.gender = "Male";               // User's gender
		state.ageGroup = "Adult";            // User's age group

		// Spouse information
		state.spouse = {
			type: "Wife",                    // Options: "Wife", "Husband", "Partner", or "None"
			title: "",                       // Used only if type is "Partner" (optional)
			name: "Ginny Weasley"            // Spouse's name
		};

		// Kids information (array of kid objects)
		// Note: Using "👦 Boy" and "👧 Girl" to match familyView.js dropdown options
		state.kids = [
			{ gender: "👦 Boy", name: "James Sirius Potter" },
			{ gender: "👧 Girl", name: "Lily Luna Potter" }
		];

		// Pets information (array of pet objects)
		// "Owl" is not one of the predefined options, so it will trigger the custom "Other" input.
		state.pets = [
			{ type: "🐦 Bird", name: "Hedwig" }
		];

		// Other family members (array of relation objects)
		// Update to include emoji prefixes for matching, if desired.
		state.otherFamily = [
			{ relation: "👩 Mother", name: "Lily Potter" },
			{ relation: "👨 Father", name: "James Potter" }
		];

		// Additional user interests or data
		state.hobby = "Quidditch";           // User's hobby
		state.profession = "Auror";          // User's profession

		// Cached training data (pre-set sample summary)
		state.cachedTrainingData = "Harry Potter is an adult male wizard, married to Ginny Weasley, with two children, James Sirius Potter and Lily Luna Potter, and an owl named Hedwig. His interests include playing Quidditch and working as an Auror.";
	} else if (username.toLowerCase() === "ricksanchez") {
		// Basic user information for Rick Sanchez
		state.name = "Rick Sanchez";         // User's name
		state.gender = "Male";               // User's gender
		state.ageGroup = "Senior";            // User's age group

		// Spouse information (none in this case)
		state.spouse = {
			type: "None",
			title: "",
			name: ""
		};

		// Kids information (store gender exactly as expected by familyView.js)
		state.kids = [
			{ gender: "👧 Girl", name: "Beth Smith" }
		];

		// Pets information (none for Rick)
		state.pets = [];

		// Other family members (values not in the predefined options will trigger custom input)
		state.otherFamily = [
			{ relation: "Grandson", name: "Morty Smith" },
			{ relation: "Granddaughter", name: "Summer Smith" },
			{ relation: "Son-in-law", name: "Jerry Smith" }
		];

		// Additional user interests or data
		state.hobby = "Interdimensional adventures";  // Rick's hobby
		state.profession = "Scientist";                // Rick's profession

		// Cached training data (pre-set sample summary)
		state.cachedTrainingData = "Rick Sanchez is a senior male scientist renowned for his daring interdimensional adventures. While he has no spouse, his daughter, Beth Smith, plays a central role in his life. His extended family includes his grandson, Morty Smith, his granddaughter, Summer Smith, and his son-in-law, Jerry Smith. Known for his groundbreaking research and fearless exploration across dimensions, Rick embodies the spirit of a renegade scientist.";
	} else {
		// Optional: Handle unknown usernames
		console.warn("Unknown username provided. Setting default training state.");
		state.name = "";
		state.gender = "";
		state.ageGroup = "";
		state.spouse = { type: "None", title: "", name: "" };
		state.kids = [];
		state.pets = [];
		state.otherFamily = [];
		state.hobby = "";
		state.profession = "";
		state.cachedTrainingData = "";
	}
}
