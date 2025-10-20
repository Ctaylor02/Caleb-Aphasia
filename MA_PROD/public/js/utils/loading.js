/* =============================================================================
  File: loading.js
  Path: js/utils/loading.js
  Description: Utility for injecting and hiding loading spinner elements across views.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

/**
 * Detects whether the current device is likely a mobile platform.
 * 
 * @returns {boolean} True if on mobile, otherwise false.
 */
export function isMobile() {
	return /Mobi|Android|iPhone|iPad|iPod|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);
}

/**
 * Renders a loading animation and message inside the target container.
 * Uses a GIF on mobile and a muted, looping video on desktop.
 * 
 * @param {string} targetSelector - CSS selector for the target container.
 * @returns {void}
 */
export function showLoadingIn(targetSelector) {
	// Remove any previous loaders
	hideLoading();

	const container = document.querySelector(targetSelector);
	if (!container) {
		console.error(`Container "${targetSelector}" not found.`);
		return;
	}

	// Create loading text element
	const p = document.createElement('p');
	p.id = 'loading-text';
	p.textContent = 'L O A D I N G . . .';

	if (isMobile()) {
		// Mobile: show animated GIF
		const img = document.createElement('img');
		img.id = 'loading-animation';
		img.src = '/assets/images/loading.gif';
		img.alt = '';
		img.draggable = false;
		img.style.pointerEvents = 'none';

		container.appendChild(img);
		container.appendChild(p);
	} else {
		// Desktop: show looping .webm video
		const video = document.createElement('video');
		video.id = 'loading-animation';
		video.loop = true;
		video.autoplay = true;
		video.muted = true;
		video.playsInline = true;
		video.controls = false;
		video.disablePictureInPicture = true;
		video.setAttribute('controlsList', 'nodownload nofullscreen noremoteplayback');

		const source = document.createElement('source');
		source.src = '/assets/images/loading.webm';
		source.type = 'video/webm';

		video.appendChild(source);
		container.appendChild(video);
		container.appendChild(p);

		// Ensure autoplay works on all desktop browsers
		video.play().catch(err => {
			console.error("Error playing loading video:", err);
		});
	}
}

/**
 * Removes loading animation and text from the DOM, if present.
 * 
 * @returns {void}
 */
export function hideLoading() {
	document.getElementById('loading-animation')?.remove();
	document.getElementById('loading-text')?.remove();
}
