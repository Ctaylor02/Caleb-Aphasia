// js/index.js - Unified entry point for all pages.
// This script detects which page is currently loaded based on the URL and then dynamically imports
// and initializes the corresponding module (homeView, promptingView, or trainingView).

document.addEventListener('DOMContentLoaded', () => {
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

	} else if (path.includes('home.html') || path === '/' || path === '') {

		import('./forms/home/views/homeView.js')
			.then(() => console.log('Home module initialized.'))
			.catch(err => console.error('Failed to load home module:', err));

	} else if (path.includes('account.html') || path === '/' || path === '') {

		import('./forms/account/views/accountView.js')
			.then(() => console.log('Account module initialized.'))
			.catch(err => console.error('Failed to load account module:', err));

	} else {

		console.warn('No module matched the current page.');

	}
});
