/**
 * File: js/forms/training/views/trainingView.js
 * Description: Implements the central menu-based training view allowing users to select and edit profile sections in any order.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

// Import view creation functions
import { createNameView } from './nameView.js';
import { createGenderView } from './genderView.js';
import { createAgeGroupView } from './ageGroupView.js';
import { createFamilyView } from './familyView.js';
import { createHobbyView } from './hobbyView.js';
import { createProfessionView } from './professionView.js';
import { finalProfileView } from './finalProfileView.js';

/**
 * Runs callback after DOM readiness.
 * @param {Function} callback
 */
function ready(callback) {
	if (document.readyState !== "loading") {
		callback();
	} else {
		document.addEventListener("DOMContentLoaded", callback);
	}
}

/**
 * Initializes the training menu view with navigation buttons.
 */
function initTrainingMenu() {
	const startSection = document.getElementById("training-start-section");

	startSection.innerHTML = `
		<h1>Edit Your Profile</h1>
		<button id="training-edit-name" class="menu-button">
			<i class="fas fa-user-edit icon-left"></i> Edit Name
		</button>
		<button id="training-edit-gender" class="menu-button">
			<i class="fas fa-venus-mars icon-left"></i> Edit Gender
		</button>
		<button id="training-edit-age-group" class="menu-button">
			<i class="fas fa-hourglass-half icon-left"></i> Edit Age Group
		</button>
		<button id="training-edit-family" class="menu-button">
			<i class="fas fa-users icon-left"></i> Edit Family
		</button>
		<button id="training-edit-hobby" class="menu-button">
			<i class="fas fa-palette icon-left"></i> Edit Hobby
		</button>
		<button id="training-edit-profession" class="menu-button">
			<i class="fas fa-briefcase icon-left"></i> Edit Profession
		</button>
		<button id="training-generate-profile" class="menu-button-negative">
			<i class="fas fa-file-alt icon-left"></i> Generate Profile
		</button>
	`;

	dom.show(startSection);

	// Attach event listeners to each button
	document.getElementById("training-edit-name").onclick = () => openView(createNameView);
	document.getElementById("training-edit-gender").onclick = () => openView(createGenderView);
	document.getElementById("training-edit-age-group").onclick = () => openView(createAgeGroupView);
	document.getElementById("training-edit-family").onclick = () => openView(createFamilyView);
	document.getElementById("training-edit-hobby").onclick = () => openView(createHobbyView);
	document.getElementById("training-edit-profession").onclick = () => openView(createProfessionView);
	document.getElementById("training-generate-profile").onclick = () => openView(finalProfileView);
}

/**
 * Opens a selected view and hides the menu temporarily.
 * Each view should re-display the menu on submit.
 * @param {Function} viewCreator - Function to initialize the selected view.
 */
function openView(viewCreator) {
	const startSection = document.getElementById("training-start-section");
	dom.hide(startSection);
	viewCreator();
}

// Initialize training menu when DOM is ready
ready(() => {
	console.log("Training menu DOM loaded");
	initTrainingMenu();
});