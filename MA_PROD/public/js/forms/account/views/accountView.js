/* =============================================================================
  File: accountView.js
  Path: js/forms/account/views/accountView.js
  Description: Handles demo user login and auto-populates training state based on hardcoded usernames.
  Author: Samuel Petrarca
  Created: 2025-04-04
============================================================================= */

import * as dom from '../../../utils/dom.js';
import state from '../../../utils/state.js';

/**
 * Ensures a callback runs after the DOM has fully loaded.
 *
 * @param {Function} callback - Function to run when the DOM is ready.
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

	// Allow Enter key to trigger login from username or password input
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
			const username = usernameInput.value.trim().toLowerCase();

			// Check for recognized demo usernames
			if (username === "harrypotter" || username === "ricksanchez") {
				console.log("Login successful for", username);

				// Clear any previous login messages
				const failedMsg = document.getElementById("login-failed-message");
				const prevSuccessMsg = document.getElementById("login-successful-message");
				if (failedMsg) failedMsg.remove();
				if (prevSuccessMsg) prevSuccessMsg.remove();

				// Show login success message
				const successMessage = document.createElement("p");
				successMessage.textContent = `Login Successful for ${username === "harrypotter" ? "Harry Potter" : "Rick Sanchez"}`;
				successMessage.id = "login-successful-message";
				successMessage.style.color = "green";
				accountSection.appendChild(successMessage);

				// Load preset training data
				setTrainingState(username);

			} else {
				console.log("Login failed for", username);

				// Show failure message (reuse existing element if present)
				let failedMsg = document.getElementById("login-failed-message");
				if (!failedMsg) {
					failedMsg = document.createElement("p");
					failedMsg.id = "login-failed-message";
					failedMsg.style.color = "red";
					accountSection.appendChild(failedMsg);
				}
				failedMsg.textContent = "Login Failed. Please try again.";

				// Clear training data on failure
				setTrainingState(username);
			}
		});
	} else {
		console.error("Required login elements not found in account view.");
	}
});

/**
 * Populates the global training state based on the demo username.
 *
 * @param {string} username - One of: "harrypotter", "ricksanchez", or unknown
 */
function setTrainingState(username) {
	if (username === "harrypotter") {
		state.name = "Harry Potter";
		state.gender = "Male";
		state.ageGroup = "Adult";
		state.spouse = { type: "Wife", title: "", name: "Ginny Weasley" };
		state.kids = [
			{ gender: "👦 Boy", name: "James Sirius Potter" },
			{ gender: "👧 Girl", name: "Lily Luna Potter" }
		];
		state.pets = [
			{ type: "🐦 Bird", name: "Hedwig" }
		];
		state.otherFamily = [
			{ relation: "👩 Mother", name: "Lily Potter" },
			{ relation: "👨 Father", name: "James Potter" }
		];
		state.hobby = "Quidditch";
		state.profession = "Auror";
		state.cachedTrainingData = "Harry Potter is an adult male wizard, married to Ginny Weasley, with two children, James Sirius Potter and Lily Luna Potter, and an owl named Hedwig. His interests include playing Quidditch and working as an Auror.";
	} else if (username === "ricksanchez") {
		state.name = "Rick Sanchez";
		state.gender = "Male";
		state.ageGroup = "Senior";
		state.spouse = { type: "None", title: "", name: "" };
		state.kids = [
			{ gender: "👧 Girl", name: "Beth Smith" }
		];
		state.pets = [];
		state.otherFamily = [
			{ relation: "Grandson", name: "Morty Smith" },
			{ relation: "Granddaughter", name: "Summer Smith" },
			{ relation: "Son-in-law", name: "Jerry Smith" }
		];
		state.hobby = "Interdimensional adventures";
		state.profession = "Scientist";
		state.cachedTrainingData = "Rick Sanchez is a senior male scientist renowned for his daring interdimensional adventures. While he has no spouse, his daughter, Beth Smith, plays a central role in his life. His extended family includes his grandson, Morty Smith, his granddaughter, Summer Smith, and his son-in-law, Jerry Smith. Known for his groundbreaking research and fearless exploration across dimensions, Rick embodies the spirit of a renegade scientist.";
	} else {
		console.warn("Unknown username provided. Resetting training state.");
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
