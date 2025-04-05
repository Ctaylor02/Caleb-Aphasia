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

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

/**
 * Creates and renders the multi-step profession selection view.
 * Steps include: category → sub-category → final choice (with custom overrides at each step).
 * Saves the final profession string to state.profession and moves to the final profile view.
 */
export function createProfessionView() {
	const professionSection = document.getElementById("training-profession-section");
	let professionSelection = {};

	// Data structure for profession categories, sub-categories, and final choices.
	const professionData = {
		"Corporate & Professional": {
			"Finance & Administration": ["Accountant", "Financial Analyst", "Receptionist", "Office Manager"],
			"Legal & Education": ["Lawyer", "Professor", "School Administrator", "Teacher"],
			"Engineering & Technology": ["Software Developer", "Engineer", "Data Scientist", "Architect"],
			"Other Corporate": ["Real Estate Agent", "Business Consultant", "Marketing Manager", "Human Resources Manager"]
		},
		"Skilled Trades & Transportation": {
			"Construction & Maintenance": ["Carpenter", "Construction Worker", "Electrician", "Plumber"],
			"Transportation": ["Truck Driver", "Pilot", "Flight Attendant", "Mechanic"],
			"Public Safety": ["Firefighter", "Police Officer", "Paramedic", "Security Guard"],
			"Agriculture": ["Farmer", "Agricultural Technician", "Rancher", "Horticulturist"]
		},
		"Healthcare & Social Services": {
			"Medical": ["Dentist", "Doctor", "Nurse", "Pharmacist"],
			"Social Services": ["Social Worker", "Therapist", "Counselor", "Community Health Worker"],
			"Other Health": ["Medical Assistant", "Physical Therapist", "Lab Technician", "Dietitian"]
		},
		"Creative & Media": {
			"Arts": ["Artist", "Photographer", "Writer", "Musician"],
			"Food & Beverage": ["Barista", "Chef", "Waiter/Waitress", "Restaurant Manager"],
			"Journalism": ["Journalist", "Reporter", "Editor", "Broadcaster"],
			"Other Creative": ["Graphic Designer", "Animator", "Fashion Designer", "Interior Designer"]
		}
	};
	
	// state.profession holds the final choice, e.g., "Animator"
	const selectedFinalChoice  = state.profession;
	let selectedCategory = null;
	let selectedSubCategory = null;

	// Loop through professionData to find the matching category and subcategory
	for (const category in professionData) {
		for (const subCategory in professionData[category]) {
			if (professionData[category][subCategory].includes(selectedFinalChoice )) {
				selectedCategory = category;
				selectedSubCategory = subCategory;
				break;
			}
		}
		if (selectedCategory && selectedSubCategory) break;
	}
	
	// Get rid of nulls for custom checks later
	if (!selectedCategory) {
		selectedCategory = selectedFinalChoice ? 'Custom' : null;
	}
	if (!selectedSubCategory && selectedCategory === 'Custom') {
		selectedSubCategory = 'Custom';
	}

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
		let selectedChoice = selectedFinalChoice || '';
		professionSection.innerHTML = `
			<h2>Select a Profession Category</h2>
			<div id="training-profession-categories" class="button-row">
				${Object.keys(professionData).map(category => `
					<button class="category-button${category === selectedCategory ? ' selected' : ''}" data-category="${category}">
						${topLevelEmojis[category]} ${category}
					</button>`).join('')}
				<button class="category-button${selectedCategory && !professionData[selectedCategory] ? ' selected' : ''}" data-category="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-category" class="${selectedCategory && !professionData[selectedCategory] ? '' : 'hidden'}">
				<input type="text" id="training-custom-category-input" placeholder="Enter custom profession..." value="${selectedCategory && !professionData[selectedCategory] ? selectedChoice : ''}">
				<button id="training-submit-custom-category" class="menu-button">Next</button>
			</div>
		`;

		dom.show(professionSection);

		document.getElementById('training-profession-categories').onclick = e => {
			if (e.target.matches('[data-category]')) {
				const category = e.target.dataset.category;
				if (category === 'Custom') {
					dom.show(document.getElementById('training-custom-category'));
				} else {
					professionSelection.category = category;
					renderSubCategories(category);
				}
			}
		};

		document.getElementById('training-submit-custom-category').onclick = () => {
			professionSelection.category = document.getElementById('training-custom-category-input').value.trim() || 'Custom';
			state.profession = professionSelection.category;
			returnToMenu();
		};
	}

	/**
	 * Renders sub-category options based on selected top-level category.
	 *
	 * @param {string} category - The selected top-level category.
	 */
	function renderSubCategories(category) {
		const subCategories = professionData[category];
		let selectedChoice = selectedFinalChoice || '';
		professionSection.innerHTML = `
			<h2>Select a Sub-Category in ${category}</h2>
			<div id="training-profession-subcategories" class="button-row">
				${Object.keys(subCategories).map(sub => `
					<button class="category-button${sub === selectedSubCategory ? ' selected' : ''}" data-subcategory="${sub}">
						${subCategoryEmojis[sub]} ${sub}
					</button>`).join('')}
				<button class="category-button${selectedSubCategory && !subCategories[selectedSubCategory] ? ' selected' : ''}" data-subcategory="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-subcategory" class="${selectedSubCategory && !subCategories[selectedSubCategory] ? '' : 'hidden'}">
				<input type="text" id="training-custom-subcategory-input" placeholder="Enter custom profession..." value="${selectedSubCategory && !subCategories[selectedSubCategory] ? selectedChoice : ''}">
				<button id="training-submit-custom-subcategory" class="menu-button">Next</button>
			</div>
		`;

		document.getElementById('training-profession-subcategories').onclick = e => {
			if (e.target.matches('[data-subcategory]')) {
				const sub = e.target.dataset.subcategory;
				if (sub === 'Custom') {
					dom.show(document.getElementById('training-custom-subcategory'));
				} else {
					professionSelection.subCategory = sub;
					renderFinalChoices(category, sub);
				}
			}
		};

		document.getElementById('training-submit-custom-subcategory').onclick = () => {
			professionSelection.subCategory = document.getElementById('training-custom-subcategory-input').value.trim() || 'Custom';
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
		const choices = professionData[category]?.[subCategory] || [];
		let selectedChoice = selectedFinalChoice || '';

		professionSection.innerHTML = `
			<h2>Select a Profession in ${subCategory}</h2>
			<div id="training-profession-choices" class="button-row">
				${choices.map(choice => `
					<button class="category-button${choice === selectedChoice ? ' selected' : ''}" data-choice="${choice}">
						${finalChoiceEmojis[choice]} ${choice}
					</button>`).join('')}
				<button class="category-button${selectedChoice && !choices.includes(selectedChoice) ? ' selected' : ''}" data-choice="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-choice" class="${selectedChoice && !choices.includes(selectedChoice) ? '' : 'hidden'}">
				<input type="text" id="training-custom-choice-input" placeholder="Enter custom profession..." value="${selectedChoice && !choices.includes(selectedChoice) ? selectedChoice : ''}">
			</div>
			<div>
				<button id="training-submit-profession" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-cancel-profession" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-profession-choices').onclick = e => {
			if (e.target.matches('[data-choice]')) {
				selectedChoice = e.target.dataset.choice;
				professionSection.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('selected'));
				e.target.classList.add('selected');
				dom.toggle(document.getElementById('training-custom-choice'), selectedChoice === 'Custom');
			}
		};

		document.getElementById('training-submit-profession').onclick = () => {
			if (selectedChoice === 'Custom') {
				const customProfession = document.getElementById('training-custom-choice-input').value.trim() || 'Custom';
				state.profession = customProfession;
			} else if (selectedChoice) {
				state.profession = selectedChoice;
			} else {
				alert("Please select a profession before submitting.");
				return;
			}
			console.log('Profession saved:', state.profession);
			returnToMenu();
		};

		document.getElementById('training-cancel-profession').onclick = () => {
			returnToMenu();
		};
	}

	function returnToMenu() {
		dom.hide(professionSection);
		dom.show(document.getElementById("training-start-section"));
	}

	renderTopLevel();
}
