/* =============================================================================
  File: listeningView.js
  Path: js/forms/listening/views/listeningView.js
  Description: Microphone interface using Web Speech API to display real-time transcription.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';

/**
 * Ensures a callback runs after the DOM is fully loaded.
 *
 * @param {Function} callback - Function to execute once DOM is ready
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

/**
 * Fades out the given element over a specified duration, then runs a callback.
 *
 * @param {HTMLElement} element - Element to fade out
 * @param {number} duration - Duration in ms
 * @param {Function} [callback] - Optional function to run after fade completes
 */
function fadeOut(element, duration, callback) {
	element.style.transition = `opacity ${duration}ms`;
	element.style.opacity = 0;
	setTimeout(() => {
		if (callback) callback();
	}, duration);
}

/**
 * Fades in the given element over a specified duration.
 *
 * @param {HTMLElement} element - Element to fade in
 * @param {number} duration - Duration in ms
 */
function fadeIn(element, duration) {
	element.style.transition = `opacity ${duration}ms`;
	element.style.opacity = 1;
}

// ---------------------------
// Main Microphone Flow Logic
// ---------------------------
ready(() => {
	const listeningSection = document.getElementById('listening-section');
	if (!listeningSection) {
		console.error("listening-section element not found");
		return;
	}

	// Initialize section appearance
	listeningSection.style.opacity = 1;
	listeningSection.style.textAlign = 'center';

	// Create mic icon container and icon
	const micContainer = document.createElement('div');
	micContainer.className = 'mic-container';
	micContainer.style.display = 'inline-block';
	micContainer.style.position = 'relative';

	const micButton = document.createElement('i');
	micButton.className = 'fas fa-microphone-lines';
	micButton.style.fontSize = '100px';
	micButton.style.cursor = 'pointer';
	micButton.style.margin = '20px';

	micContainer.appendChild(micButton);
	listeningSection.appendChild(micContainer);

	// Create transcript display area
	const displayEl = document.createElement('p');
	displayEl.style.fontSize = '1.5rem';
	displayEl.style.fontFamily = 'Open Sans, sans-serif';
	displayEl.style.opacity = 1;
	listeningSection.appendChild(displayEl);

	// ---------------------------
	// Speech Recognition Setup
	// ---------------------------
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	if (!SpeechRecognition) {
		alert('Sorry, your browser does not support Speech Recognition.');
		return;
	}

	const recognition = new SpeechRecognition();
	recognition.continuous = true;
	recognition.interimResults = true;
	recognition.lang = 'en-US';

	let isRecording = false;
	let fullTranscript = '';
	let currentTranscript = '';

	/**
	 * Updates the display to show the last 3 words using fade animation.
	 *
	 * @param {string} transcript - Live or final transcript string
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
		updateDisplay(currentTranscript);
	};

	recognition.onerror = (event) => {
		console.error('Speech recognition error:', event.error);
	};

	recognition.onend = () => {
		console.log('Final Transcript:', currentTranscript.trim());
		const conversation = currentTranscript.trim().slice(-512);
		state.cachedConversation = conversation;
		console.log('cachedConversation: ', state.cachedConversation);

		fadeOut(listeningSection, 500, () => {
			listeningSection.innerHTML = `
				<h3>${conversation}</h3>
				<button class="menu-button" onclick="location.href='/pages/prompting.html'">
					<i class="fas fa-comment-dots icon-left"></i> Generate Prompts
				</button>
			`;
			listeningSection.style.opacity = 0;
			fadeIn(listeningSection, 500);
		});
	};

	// ---------------------------
	// Mic Button Interaction
	// ---------------------------
	micContainer.addEventListener('click', () => {
		if (!isRecording) {
			fullTranscript = '';
			currentTranscript = '';
			recognition.start();
			isRecording = true;
			micContainer.classList.add('active');
		} else {
			recognition.stop();
			isRecording = false;
			micContainer.classList.remove('active');
		}
	});
});
