/**
 * File: js/api/languageModelAPI.js
 * Description: Handles API communication with the language model server, 
 *              including request management and aborting previous requests.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// API endpoint for the language model server
export const API_URL = "/api/generate";

// Keep track of the current controller globally for request cancellation
let currentController = null;

/**
 * Sends a POST request to the language model API with the given prompt.
 * Aborts any previous pending request before sending a new one.
 * 
 * @param {string} prompt - The input text prompt to send to the language model.
 * @returns {Promise<string | undefined>} - The generated response from the language model,
 *                                          or undefined if the request was aborted or failed.
 */
export async function callAPI(prompt) {
	// Abort the previous request if it's still pending
	if (currentController) {
		currentController.abort();
	}

	// Create a new controller for this request
	currentController = new AbortController();
	const signal = currentController.signal;

	const loadingAnimation = document.getElementById("loading-animation");

	// Display loading animation while waiting for the API response
	if (loadingAnimation) loadingAnimation.style.display = "block";

	try {
		const payload = {
			model: "phi4", // Specify the model to use
			prompt,       // Pass the input prompt
			stream: false // Disable streaming response
		};

		const response = await fetch(API_URL, {
			method: "POST",
			headers: {
				"Content-Type": "application/json; charset=utf-8"
			},
			body: JSON.stringify(payload),
			signal // Attach the abort signal to allow cancellation
		});

		// Throw error if the response is not successful
		if (!response.ok)
			throw new Error(`Unexpected response: ${response.statusText}`);

		const data = await response.json();

		console.log("Prompt: " + prompt);
		console.log("Response: " + data.response);

		return data.response;

	} catch (err) {
		// Handle abort separately to avoid unnecessary error logging
		if (err.name === 'AbortError') {
			console.warn("Previous request aborted");
		} else {
			console.error(err);
		}
	} finally {
		// Always hide the loading animation when the request completes
		if (loadingAnimation)
			loadingAnimation.style.display = "none";
	}
}
