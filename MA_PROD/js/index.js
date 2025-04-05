/* =============================================================================
  File: index.js
  Path: js/index.js
  Description: Main JavaScript entry point; triggers initial module imports 
               based on the current page path.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

/**
 * Ensures the given callback runs after the DOM is fully loaded.
 * If DOM is already ready, runs the callback immediately.
 *
 * @param {Function} callback - Function to run after DOMContentLoaded
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback(); // DOM is already ready
	} else {
		document.addEventListener("DOMContentLoaded", callback); // Wait until ready
	}
}

/**
 * Dynamically loads the appropriate view module based on the current page URL.
 * Matches partial paths to known view types and defers loading via import().
 */
ready(() => {
	const path = window.location.pathname;

	if (path.includes('training.html')) {

		import('./forms/training/views/trainingView.js')
			.then(() => console.log('Training module initialized.'))
			.catch(err => console.error('Failed to load training module:', err));

	} else if (path.includes('listening.html')) {

		import('./forms/listening/views/listeningView.js')
			.then(() => console.log('Listening module initialized.'))
			.catch(err => console.error('Failed to load listening module:', err));

	} else if (path.includes('prompting.html')) {

		import('./forms/prompting/views/promptingView.js')
			.then(() => console.log('Prompting module initialized.'))
			.catch(err => console.error('Failed to load prompting module:', err));

	} else if (path.includes('account.html')) {

		import('./forms/account/views/accountView.js')
			.then(() => console.log('Account module initialized.'))
			.catch(err => console.error('Failed to load account module:', err));

	} else if (path.includes('home.html') || path === '/' || path === '') {

		import('./forms/home/views/homeView.js')
			.then(() => console.log('Home module initialized.'))
			.catch(err => console.error('Failed to load home module:', err));

	} else {
		// Catch-all for any unexpected page routing
		console.warn('No module matched the current page.');

	}
});
