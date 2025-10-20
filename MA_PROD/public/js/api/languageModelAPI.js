/* =============================================================================
  File: languageModelAPI.js
  Path: js/api/languageModelAPI.js
  Description: Handles API calls to the GPT-3.5 language model via hosted proxy,
               including abort logic and UI loading feedback.
  Author: Caleb Taylor (modified from Samuel Petrarca)
  Updated: 2025-10-20
============================================================================= */

// Replace with your deployed Vercel endpoint
export const API_URL = "https://aphasia-backend-fc3pr9fwa-calebs-projects-ce424aef.vercel.app/api/generate";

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
  // Abort any previous request still in progress
  if (currentController) {
    currentController.abort();
  }

  // Setup a new AbortController for the current request
  currentController = new AbortController();
  const signal = currentController.signal;

  const loadingAnimation = document.getElementById("loading-animation");

  // Show loading animation while waiting for response
  if (loadingAnimation) loadingAnimation.style.display = "block";

  try {
    const payload = { prompt };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Unexpected response: ${response.statusText}`);
    }

    const data = await response.json();

    console.log("Prompt:", prompt);
    console.log("Response:", data.output);

    return data.output;

  } catch (err) {
    if (err.name === "AbortError") {
      console.warn("Previous request aborted");
    } else {
      console.error("API call failed:", err);
    }
  } finally {
    // Hide loading animation after completion
    if (loadingAnimation) {
      loadingAnimation.style.display = "none";
    }
  }
}
