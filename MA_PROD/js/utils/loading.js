/**
 * File: js/utils/loading.js
 * Description: Provides utilities to display and remove a loading animation and message
 *              based on the user's device type (mobile or desktop).
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

/**
 * Detects whether the current user agent is a mobile device.
 * 
 * @returns {boolean} True if the user agent matches known mobile devices, otherwise false.
 */
export function isMobile() {
	return /Mobi|Android|iPhone|iPad|iPod|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);
}

/**
 * Displays a loading animation (GIF for mobile, video for desktop)
 * and an accompanying "LOADING..." message in the specified container.
 * 
 * @param {string} targetSelector - CSS selector string for the container element to display loading in.
 * @returns {void}
 */
export function showLoadingIn(targetSelector) {
	// Remove existing animation if it already exists
	document.getElementById('loading-animation')?.remove();

	const container = document.querySelector(targetSelector);

	if (!container) {
		console.error(`Container "${targetSelector}" not found.`);
		return;
	}

	// Create the "LOADING..." text element
	const p = document.createElement('p');
	p.id = 'loading-text';
	p.textContent = 'L O A D I N G . . .';

	if (isMobile()) {
		// Use an animated GIF for mobile devices
		const img = document.createElement('img');
		img.id = 'loading-animation';
		img.src = '/assets/images/loading.gif';
		img.alt = '';

		// Optionally disable interactions for the image
		img.draggable = false;
		img.style.pointerEvents = 'none';

		container.appendChild(img);
		container.appendChild(p);
	} else {
		// Use a looping video for desktop devices
		const video = document.createElement('video');
		video.id = 'loading-animation';
		video.loop = true;
		video.autoplay = true;
		video.muted = true;
		video.playsInline = true; // Enables inline playback on mobile Safari
		video.disablePictureInPicture = true; // Disable picture-in-picture
		video.setAttribute('controlsList', 'nodownload nofullscreen noremoteplayback'); // Remove unwanted controls
		// Ensure controls are not visible
		video.controls = false;

		const source = document.createElement('source');
		source.src = '/assets/images/loading.webm';
		source.type = 'video/webm';

		video.appendChild(source);
		container.appendChild(video);
		container.appendChild(p);

		// Ensure autoplay doesn't throw an error (e.g., browser blocking autoplay)
		video.play().catch(err => {
			console.error("Error playing video:", err);
		});
	}
}

/**
 * Removes the loading animation and loading text from the DOM, if present.
 * 
 * @returns {void}
 */
export function hideLoading() {
	document.getElementById('loading-animation')?.remove();
	document.getElementById('loading-text')?.remove();
}
