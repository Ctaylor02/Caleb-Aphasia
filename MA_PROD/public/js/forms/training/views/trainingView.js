/* =============================================================================
  File: trainingView.js
  Path: js/forms/training/views/trainingView.js
  Description: Guides user through form-driven training module to capture profile data.
  Author: Samuel Petrarca
  Updated: 2025-10-12 by Caleb Taylor — added Interests feature
============================================================================= */

import * as dom from '../../../utils/dom.js';

import { createNameView } from './nameView.js';
import { createGenderView } from './genderView.js';
import { createAgeGroupView } from './ageGroupView.js';
import { createFamilyView } from './familyView.js';
import { createHobbyView } from './hobbyView.js';
import { createProfessionView } from './professionView.js';
import { finalProfileView } from './finalProfileView.js';
import { createInterestsView } from './interestsView.js';

/**
 * Executes callback after the DOM is fully ready.
 *
 * @param {Function} callback - Function to execute after DOMContentLoaded
 */
function ready(callback) {
  if (document.readyState !== "loading") {
    callback();
  } else {
    document.addEventListener("DOMContentLoaded", callback);
  }
}

/**
 * Initializes the training menu view and attaches navigation button listeners.
 * Each button launches a form-based subview for capturing a specific profile field.
 */
function initTrainingMenu() {
  const startSection = document.getElementById("training-start-section");
  if (!startSection) {
    console.error("Missing #training-start-section — cannot initialize training menu.");
    return;
  }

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
    <button id="training-edit-interests" class="menu-button">
      <i class="fas fa-star icon-left"></i> Edit Interests
    </button>
    <button id="training-edit-profession" class="menu-button">
      <i class="fas fa-briefcase icon-left"></i> Edit Profession
    </button>
    <button id="training-generate-profile" class="menu-button-negative">
      <i class="fas fa-file-alt icon-left"></i> Generate Profile
    </button>
  `;

  dom.show(startSection);

  // Attach subview entry points
  document.getElementById("training-edit-name").onclick = () => openView(createNameView);
  document.getElementById("training-edit-gender").onclick = () => openView(createGenderView);
  document.getElementById("training-edit-age-group").onclick = () => openView(createAgeGroupView);
  document.getElementById("training-edit-family").onclick = () => openView(createFamilyView);
  document.getElementById("training-edit-hobby").onclick = () => openView(createHobbyView);
  document.getElementById("training-edit-interests").onclick = () => openView(createInterestsView);
  document.getElementById("training-edit-profession").onclick = () => openView(createProfessionView);
  document.getElementById("training-generate-profile").onclick = () => openView(finalProfileView);
}

/**
 * Hides the main menu and loads the given subview.
 * Each subview is responsible for showing the menu again after submit.
 *
 * @param {Function} viewCreator - View module function to initialize
 */
function openView(viewCreator) {
  const startSection = document.getElementById("training-start-section");
  dom.hide(startSection);
  viewCreator();
}

// -------------------------
// Entry point on DOM ready
// -------------------------
ready(() => {
  console.log("Training menu DOM loaded");
  initTrainingMenu();
});
