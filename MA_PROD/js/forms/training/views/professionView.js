/**
 * File: js/forms/training/views/professionView.js
 * Description: Displays a multi-step list of profession options. The flow is:
 *              1. Top-level category selection (four fixed + custom)
 *              2. Sub-category selection (four per top-level; if not available, a custom option is provided)
 *              3. Final choice selection (four choices per sub-category + custom)
 *              Custom inputs at any level allow the user to enter their own value.
 *              Once a final profession is chosen, state.profession is set as a string and the view advances to the final profile.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state object to store the selected profession as a string.
import state from '../../../utils/state.js';

// Import the function that generates and displays the final profile
import { finalProfileView } from './finalProfileView.js';

// Import DOM utility functions for showing/hiding sections
import * as dom from '../utils/dom.js';

/**
 * Creates and renders the multi-step profession selection view.
 * Steps include: category → sub-category → final choice (with custom overrides at each step).
 * Saves the final profession string to state.profession and moves to the final profile view.
 */
export function createProfessionView() {
	const professionSection = document.getElementById("profession-section");

	// Local object to hold the multi-step selection.
	let professionSelection = {};

	// Data structure for profession categories, sub-categories, and final choices.
	const professionData = {
		"Corporate & Professional": {
			subCategories: {
				"Finance & Administration": [
					"Accountant",
					"Financial Analyst",
					"Receptionist",
					"Office Manager"
				],
				"Legal & Education": [
					"Lawyer",
					"Professor",
					"School Administrator",
					"Teacher"
				],
				"Engineering & Technology": [
					"Software Developer",
					"Engineer",
					"Data Scientist",
					"Architect"
				],
				"Other Corporate": [
					"Real Estate Agent",
					"Business Consultant",
					"Marketing Manager",
					"Human Resources Manager"
				]
			}
		},
		"Skilled Trades & Transportation": {
			subCategories: {
				"Construction & Maintenance": [
					"Carpenter",
					"Construction Worker",
					"Electrician",
					"Plumber"
				],
				"Transportation": [
					"Truck Driver",
					"Pilot",
					"Flight Attendant",
					"Mechanic"
				],
				"Public Safety": [
					"Firefighter",
					"Police Officer",
					"Paramedic",
					"Security Guard"
				],
				"Agriculture": [
					"Farmer",
					"Agricultural Technician",
					"Rancher",
					"Horticulturist"
				]
			}
		},
		"Healthcare & Social Services": {
			subCategories: {
				"Medical": [
					"Dentist",
					"Doctor",
					"Nurse",
					"Pharmacist"
				],
				"Social Services": [
					"Social Worker",
					"Therapist",
					"Counselor",
					"Community Health Worker"
				],
				"Other Health": [
					"Medical Assistant",
					"Physical Therapist",
					"Lab Technician",
					"Dietitian"
				]
			}
		},
		"Creative & Media": {
			subCategories: {
				"Arts": [
					"Artist",
					"Photographer",
					"Writer",
					"Musician"
				],
				"Food & Beverage": [
					"Barista",
					"Chef",
					"Waiter/Waitress",
					"Restaurant Manager"
				],
				"Journalism": [
					"Journalist",
					"Reporter",
					"Editor",
					"Broadcaster"
				],
				"Other Creative": [
					"Graphic Designer",
					"Animator",
					"Fashion Designer",
					"Interior Designer"
				]
			}
		}
	};

	// Mapping for top-level category emojis.
	const topLevelEmojis = {
		"Corporate & Professional": "💼",
		"Skilled Trades & Transportation": "🚚",
		"Healthcare & Social Services": "🩺",
		"Creative & Media": "🎭",
		"Custom": "🛠️"
	};

	// Mapping for sub-category emojis.
	const subCategoryEmojis = {
		"Finance & Administration": "💰",
		"Legal & Education": "⚖️",
		"Engineering & Technology": "🖥️",
		"Other Corporate": "🏢",
		"Construction & Maintenance": "🏗️",
		"Transportation": "🚗",
		"Public Safety": "🚨",
		"Agriculture": "🌾",
		"Medical": "🩺",
		"Social Services": "🤝",
		"Other Health": "🏥",
		"Arts": "🎨",
		"Food & Beverage": "🍽️",
		"Journalism": "📰",
		"Other Creative": "🎭",
		"Custom": "🛠️"
	};

	// Mapping for final choice emojis.
	const finalChoiceEmojis = {
		// Corporate & Professional
		"Accountant": "📒",
		"Financial Analyst": "📈",
		"Receptionist": "📞",
		"Office Manager": "📋",
		"Lawyer": "⚖️",
		"Professor": "🎓",
		"School Administrator": "🏫",
		"Teacher": "👩‍🏫",
		"Software Developer": "💻",
		"Engineer": "👩‍💻",
		"Data Scientist": "🔢",
		"Architect": "🏛️",
		"Real Estate Agent": "🏠",
		"Business Consultant": "💼",
		"Marketing Manager": "📊",
		"Human Resources Manager": "👥",

		// Skilled Trades & Transportation
		"Carpenter": "🪚",
		"Construction Worker": "🏗️",
		"Electrician": "💡",
		"Plumber": "🚰",
		"Truck Driver": "🚚",
		"Pilot": "👨‍✈️",
		"Flight Attendant": "✈️",
		"Mechanic": "🔧",
		"Firefighter": "👨‍🚒",
		"Police Officer": "👮",
		"Paramedic": "🚑",
		"Security Guard": "🔒",
		"Farmer": "🚜",
		"Agricultural Technician": "🧪",
		"Rancher": "🐄",
		"Horticulturist": "🌷",

		// Healthcare & Social Services
		"Dentist": "🦷",
		"Doctor": "👨‍⚕️",
		"Nurse": "🧑‍⚕️",
		"Pharmacist": "💊",
		"Social Worker": "🤝",
		"Therapist": "🗣️",
		"Counselor": "💬",
		"Community Health Worker": "🤲",
		"Medical Assistant": "🩹",
		"Physical Therapist": "🏃",
		"Lab Technician": "⚗️",
		"Dietitian": "🥗",

		// Creative & Media
		"Artist": "🎨",
		"Photographer": "📸",
		"Writer": "✍️",
		"Musician": "🎵",
		"Barista": "☕",
		"Chef": "👨‍🍳",
		"Waiter/Waitress": "🍽️",
		"Restaurant Manager": "📋",
		"Journalist": "📰",
		"Reporter": "📰",
		"Editor": "✂️",
		"Broadcaster": "📡",
		"Graphic Designer": "🖌️",
		"Animator": "🎞️",
		"Fashion Designer": "👗",
		"Interior Designer": "🛋️",
		"Other": "❓"
	};

	/**
	 * Renders top-level category buttons and handles their selection.
	 * Shows input if user selects custom option; otherwise, proceeds to sub-categories.
	 */
	function renderTopLevel() {
		professionSelection = {};

		professionSection.innerHTML = `
			<h2>Select a Profession Category</h2>
			<div class="button-row" id="profession-top-level-buttons">
				<button data-category="Corporate & Professional" class="category-button">${topLevelEmojis["Corporate & Professional"]} Corporate & Professional</button>
				<button data-category="Skilled Trades & Transportation" class="category-button">${topLevelEmojis["Skilled Trades & Transportation"]} Skilled Trades & Transportation</button>
				<button data-category="Healthcare & Social Services" class="category-button">${topLevelEmojis["Healthcare & Social Services"]} Healthcare & Social Services</button>
				<button data-category="Creative & Media" class="category-button">${topLevelEmojis["Creative & Media"]} Creative & Media</button>
				<button data-category="Custom" class="category-button">${topLevelEmojis["Custom"]} Custom</button>
			</div>
			<div id="profession-custom-input-section" class="hidden">
				<input type="text" id="profession-custom-input" placeholder="Enter your custom profession category">
				<button id="profession-submit-custom-input" class="menu-button">Next</button>
			</div>
		`;

		dom.show(professionSection);

		const topButtons = document.getElementById("profession-top-level-buttons");
		const customSection = document.getElementById("profession-custom-input-section");

		topButtons.onclick = e => {
			if (e.target.matches("button[data-category]")) {
				const category = e.target.dataset.category;
				if (category === "Custom") {
					dom.show(customSection);
				} else {
					professionSelection.category = category;
					renderSubCategories(category);
				}
			}
		};

		const submitCustom = document.getElementById("profession-submit-custom-input");

		submitCustom.onclick = () => {
			const customInput = document.getElementById("profession-custom-input").value.trim();
			professionSelection.category = customInput || "Custom";

			console.log("Custom top-level profession category:", professionSelection.category);

			// Skips sub-category when custom input is used
			state.profession = professionSelection.category;
			dom.hide(professionSection);
			finalProfileView();
		};
	}

	/**
	 * Renders sub-category options based on selected top-level category.
	 *
	 * @param {string} category - The selected top-level category.
	 */
	function renderSubCategories(category) {
		const subCategories = professionData[category]?.subCategories || {};
		const subCategoryKeys = [...Object.keys(subCategories), "Custom"];

		professionSection.innerHTML = `
			<h2>Select a Sub-Category in ${category}</h2>
			<div class="button-row" id="profession-sub-category-buttons">
				${subCategoryKeys
					.map(
						sub =>
							`<button data-subcategory="${sub}" class="category-button">${subCategoryEmojis[sub] || ""} ${sub}</button>`
					)
					.join('')}
			</div>
			<div id="profession-sub-custom-input-section" class="hidden">
				<input type="text" id="profession-sub-custom-input" placeholder="Enter your custom sub-category">
				<button id="profession-sub-submit-custom-input" class="menu-button">Next</button>
			</div>
		`;

		const subButtons = document.getElementById("profession-sub-category-buttons");
		const customSection = document.getElementById("profession-sub-custom-input-section");

		subButtons.onclick = e => {
			if (e.target.matches("button[data-subcategory]")) {
				const subCategory = e.target.dataset.subcategory;
				if (subCategory === "Custom") {
					dom.show(customSection);
				} else {
					professionSelection.subCategory = subCategory;
					renderFinalChoices(category, subCategory);
				}
			}
		};

		const submitCustom = document.getElementById("profession-sub-submit-custom-input");

		submitCustom.onclick = () => {
			const customInput = document.getElementById("profession-sub-custom-input").value.trim();
			professionSelection.subCategory = customInput || "Custom";
			console.log("Custom sub-category entered:", professionSelection.subCategory);
			renderFinalChoices(category, professionSelection.subCategory);
		};
	}

	/**
	 * Renders final profession choices and saves selected option to state.
	 *
	 * @param {string} category - The top-level category.
	 * @param {string} subCategory - The chosen sub-category.
	 */
	function renderFinalChoices(category, subCategory) {
		let choices = professionData[category]?.subCategories[subCategory] || [];
		choices = [...choices, "Custom"];

		professionSection.innerHTML = `
			<h2>Select a Profession in ${subCategory}</h2>
			<div class="button-row" id="profession-final-choice-buttons">
				${choices
					.map(choice => `<button data-choice="${choice}" class="category-button">${finalChoiceEmojis[choice] || ""} ${choice}</button>`)
					.join('')}
			</div>
			<div id="profession-final-custom-input-section" class="hidden">
				<input type="text" id="profession-final-custom-input" placeholder="Enter your custom profession">
				<button id="profession-final-submit-custom-input" class="menu-button">Finish</button>
			</div>
		`;

		const choiceButtons = document.getElementById("profession-final-choice-buttons");
		const customSection = document.getElementById("profession-final-custom-input-section");

		choiceButtons.onclick = e => {
			if (e.target.matches("button[data-choice]")) {
				const choice = e.target.dataset.choice;
				if (choice === "Custom") {
					dom.show(customSection);
				} else {
					professionSelection.finalChoice = choice;

					console.log("Profession selected:", professionSelection);

					state.profession = `${professionSelection.category} > ${professionSelection.subCategory} > ${professionSelection.finalChoice}`;
					dom.hide(professionSection);
					finalProfileView();
				}
			}
		};

		const submitCustom = document.getElementById("profession-final-submit-custom-input");

		submitCustom.onclick = () => {
			const customInput = document.getElementById("profession-final-custom-input").value.trim();
			professionSelection.finalChoice = customInput || "Custom";

			console.log("Custom final profession entered:", professionSelection);

			state.profession = `${professionSelection.category} > ${professionSelection.subCategory} > ${professionSelection.finalChoice}`;
			dom.hide(professionSection);
			finalProfileView();
		};
	}

	renderTopLevel();
}
