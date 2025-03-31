// js/api/languageModelAPI.js - Handles API communication with the language model server.
export const API_URL = "/api/generate";

// Keep track of the current controller globally
let currentController = null;

export async function callAPI(prompt) {
  // Abort the previous request if it's still pending
  if (currentController) {
    currentController.abort();
  }

  // Create a new controller for this request
  currentController = new AbortController();
  const signal = currentController.signal;

  const loadingAnimation = document.getElementById("loading-animation");
  if (loadingAnimation) loadingAnimation.style.display = "block";

  try {
    const payload = {
      model: "phi4",
      prompt,
      stream: false
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal // attach the abort signal
    });

    if (!response.ok) throw new Error(`Unexpected response: ${response.statusText}`);

    const data = await response.json();
    console.log("Prompt: " + prompt);
    console.log("Response: " + data.response);
    return data.response;

  } catch (err) {
    if (err.name === 'AbortError') {
      console.warn("Previous request aborted");
    } else {
      console.error(err);
    }
  } finally {
    if (loadingAnimation) loadingAnimation.style.display = "none";
  }
}
