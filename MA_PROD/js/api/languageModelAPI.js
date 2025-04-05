/* =============================================================================
  File: languageModelAPI.js
  Path: js/api/languageModelAPI.js
  Description: Handles API calls to the local phi4 language model via proxy,
               including abort logic and UI loading feedback.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

// API endpoint for the language model server
export const API_URL = "/api/generate";

// Track the current AbortController globally to cancel in-flight requests
let currentController = null;

/**
 * Sends a POST request to the language model API with the given prompt.
 * Automatically aborts any previous request and shows a loading animation.
 *
 * @param {string} prompt - The prompt string to submit to the AI model
 * @returns {Promise<string | undefined>} - AI response or undefined on failure/abort
 */
export async function callAPI(prompt) {
	// Abort the previous request if it's still in progress
	if (currentController) {
		currentController.abort();
	}

	// Setup a new AbortController for the current request
	currentController = new AbortController();
	const signal = currentController.signal;

	const loadingAnimation = document.getElementById("loading-animation");

	// Display loading animation while waiting for the API response
	if (loadingAnimation) loadingAnimation.style.display = "block";

	try {
		const payload = {
			model: "phi4",		// Specify the model being used (phi-4 via Ollama)
			prompt,				// User-provided prompt string
			stream: false		// Disable streaming responses (use full string return)
		};

		const response = await fetch(API_URL, {
			method: "POST",
			headers: {
				"Content-Type": "application/json; charset=utf-8"
			},
			body: JSON.stringify(payload),
			signal
		});

		if (!response.ok) {
			throw new Error(`Unexpected response: ${response.statusText}`);
		}

		const data = await response.json();

		console.log("Prompt: " + prompt);
		console.log("Response: " + data.response);

		return data.response;

	} catch (err) {
		if (err.name === "AbortError") {
			console.warn("Previous request aborted");
		} else {
			console.error(err);
		}
	} finally {
		// Always hide loading animation after response or failure
		if (loadingAnimation) {
			loadingAnimation.style.display = "none";
		}
	}
}
