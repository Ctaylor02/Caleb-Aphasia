/**
 * File: js/listeningView.js
 * Description: Sets up the microphone UI and integrates with the Web Speech API
 *              to handle real-time voice transcription and display.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared app state
import state from '../../../utils/state.js';

/**
 * Helper function that ensures the provided callback is executed
 * once the DOM is fully loaded. If the DOM is already ready, the
 * callback runs immediately.
 * 
 * @param {Function} callback - Function to execute once DOM is ready
 * @returns {void}
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

// Helper functions for fade animations
function fadeOut(element, duration, callback) {
	element.style.transition = `opacity ${duration}ms`;
	element.style.opacity = 0;
	setTimeout(() => {
		if (callback) callback();
	}, duration);
}

function fadeIn(element, duration) {
	element.style.transition = `opacity ${duration}ms`;
	element.style.opacity = 1;
}

// Main application logic
ready(() => {
	// Get the listening section
	const listeningSection = document.getElementById('listening-section');
	if (!listeningSection) {
		console.error("listening-section element not found");
		return;
	}

	// Ensure initial opacity is set
	listeningSection.style.opacity = 1;
	// Center the content of the listening section
	listeningSection.style.textAlign = 'center';

	// Create a container for the microphone icon (for pulsing animation)
	const micContainer = document.createElement('div');
	micContainer.className = 'mic-container';
	micContainer.style.display = 'inline-block';
	micContainer.style.position = 'relative';

	// Create the microphone icon element
	const micButton = document.createElement('i');
	micButton.className = 'fas fa-microphone-lines'; // Font Awesome microphone icon
	micButton.style.fontSize = '100px';
	micButton.style.cursor = 'pointer';
	micButton.style.margin = '20px';

	// Append the mic icon to its container and then to the section
	micContainer.appendChild(micButton);
	listeningSection.appendChild(micContainer);

	// Create a paragraph element to display the last three transcribed words
	const displayEl = document.createElement('p');
	displayEl.style.fontSize = '1.5rem';
	displayEl.style.fontFamily = 'Open Sans, sans-serif';
	displayEl.style.opacity = 1;
	listeningSection.appendChild(displayEl);

	// Check for browser support for the Web Speech API
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	if (!SpeechRecognition) {
		alert('Sorry, your browser does not support Speech Recognition.');
		return;
	}

	// Initialize the Speech Recognition API
	const recognition = new SpeechRecognition();
	recognition.continuous = true;		// Keep listening continuously
	recognition.interimResults = true;	// Capture real-time, partial results
	recognition.lang = 'en-US';			// Language: English (US)

	let isRecording = false;			// Track whether we're currently recording
	let fullTranscript = '';			// Accumulates finalized transcript
	let currentTranscript = '';			// Combined transcript (final + interim)

	/**
	 * Updates the display element to show the last three words
	 * of the current transcript with a fade-out then fade-in effect.
	 * 
	 * @param {string} transcript - The full or partial transcript from recognition
	 * @returns {void}
	 */
	function updateDisplay(transcript) {
		const words = transcript.trim().split(/\s+/);
		const lastThree = words.slice(-3).join(' ');
		if (displayEl.textContent === lastThree) return;
		fadeOut(displayEl, 300, () => {
			displayEl.textContent = lastThree;
			fadeIn(displayEl, 300);
		});
	}

	// Handle speech recognition results
	recognition.onresult = (event) => {
		let interimTranscript = '';
		for (let i = event.resultIndex; i < event.results.length; i++) {
			if (event.results[i].isFinal) {
				fullTranscript += event.results[i][0].transcript + ' ';
			} else {
				interimTranscript += event.results[i][0].transcript;
			}
		}
		currentTranscript = fullTranscript + interimTranscript;
		// Show both final and interim text updates using fade transitions
		updateDisplay(currentTranscript);
	};

	// Log any speech recognition errors to the console
	recognition.onerror = (event) => {
		console.error('Speech recognition error:', event.error);
	};

	// When recognition ends (after stop), update the UI with the final transcript.
	recognition.onend = () => {
		console.log('Final Transcript:', currentTranscript.trim());
		const conversation = currentTranscript.trim().slice(-512);
		state.cachedConversation = conversation;
		console.log('cachedConversation: ', state.cachedConversation);
		fadeOut(listeningSection, 500, () => {
			listeningSection.innerHTML = `
				<h3>${conversation}</h3>
				<button class="menu-button" onclick="location.href='/pages/training.html'">
					<i class="fas fa-clipboard-list icon-left"></i> Go to training module
				</button>
				<button class="menu-button" onclick="location.href='/pages/prompting.html'">
					<i class="fas fa-comment-dots icon-left"></i> Go to prompting module
				</button>
			`;
			// Ensure new content starts hidden
			listeningSection.style.opacity = 0;
			fadeIn(listeningSection, 500);
		});
	};

	// Toggle recording state when the microphone container is clicked
	micContainer.addEventListener('click', () => {
		if (!isRecording) {
			// Start recording
			fullTranscript = '';
			currentTranscript = '';
			recognition.start();
			isRecording = true;
			// Add the active class to trigger pulsing animation
			micContainer.classList.add('active');
		} else {
			// Stop recording
			recognition.stop();
			isRecording = false;
			// Remove the active class to stop pulsing animation
			micContainer.classList.remove('active');
		}
	});
});
