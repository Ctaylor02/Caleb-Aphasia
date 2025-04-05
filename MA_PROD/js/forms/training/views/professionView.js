/* =============================================================================
  File: professionView.js
  Path: js/forms/training/views/professionView.js
  Description: Handles profession selection and optional custom entry.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the profession selection interface as a three-step decision tree:
 * Top-level category → Sub-category → Final profession.
 */
export function createProfessionView() {
	const professionSection = document.getElementById("training-profession-section");
	if (!professionSection) {
		console.error("Missing #training-profession-section — cannot render profession view.");
		return;
	}

	let professionSelection = {};
	const selectedFinalChoice = state.profession;
	let selectedCategory = null;
	let selectedSubCategory = null;

	// -------------------------
	// Profession Category Tree
	// -------------------------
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

	// -------------------------
	// Emoji Maps
	// -------------------------
	const topLevelEmojis = {
		"Corporate & Professional": "💼","Skilled Trades & Transportation": "🚚","Healthcare & Social Services": "🩺","Creative & Media": "🎭","Custom": "🛠️"
	};

	// Mapping for sub-category emojis.
	const subCategoryEmojis = {
		"Finance & Administration": "💰","Legal & Education": "⚖️","Engineering & Technology": "🖥️","Other Corporate": "🏢","Construction & Maintenance": "🏗️",
		"Transportation": "🚗","Public Safety": "🚨","Agriculture": "🌾","Medical": "🩺","Social Services": "🤝","Other Health": "🏥","Arts": "🎨","Food & Beverage": "🍽️",
		"Journalism": "📰","Other Creative": "🎭","Custom": "🛠️"
	};

	// Mapping for final choice emojis.
	const finalChoiceEmojis = {
		// Corporate & Professional
		"Accountant": "📒",	"Financial Analyst": "📈",	"Receptionist": "📞","Office Manager": "📋","Lawyer": "⚖️","Professor": "🎓",
		"School Administrator": "🏫","Teacher": "👩‍🏫","Software Developer": "💻","Engineer": "👩‍💻","Data Scientist": "🔢","Architect": "🏛️",
		"Real Estate Agent": "🏠","Business Consultant": "💼","Marketing Manager": "📊","Human Resources Manager": "👥",

		// Skilled Trades & Transportation
		"Carpenter": "🪚","Construction Worker": "🏗️","Electrician": "💡","Plumber": "🚰","Truck Driver": "🚚","Pilot": "👨‍✈️",
		"Flight Attendant": "✈️","Mechanic": "🔧","Firefighter": "👨‍🚒","Police Officer": "👮","Paramedic": "🚑","Security Guard": "🔒",
		"Farmer": "🚜","Agricultural Technician": "🧪","Rancher": "🐄","Horticulturist": "🌷",

		// Healthcare & Social Services
		"Dentist": "🦷","Doctor": "👨‍⚕️","Nurse": "🧑‍⚕️","Pharmacist": "💊","Social Worker": "🤝","Therapist": "🗣️",
		"Counselor": "💬","Community Health Worker": "🤲","Medical Assistant": "🩹","Physical Therapist": "🏃","Lab Technician": "⚗️","Dietitian": "🥗",

		// Creative & Media
		"Artist": "🎨","Photographer": "📸","Writer": "✍️","Musician": "🎵","Barista": "☕","Chef": "👨‍🍳","Waiter/Waitress": "🍽️","Restaurant Manager": "📋",
		"Journalist": "📰","Reporter": "📰","Editor": "✂️","Broadcaster": "📡","Graphic Designer": "🖌️","Animator": "🎞️",
		"Fashion Designer": "👗","Interior Designer": "🛋️","Other": "❓"
	};

	// -------------------------
	// Preselection recovery
	// -------------------------
	for (const cat in professionData) {
		for (const sub in professionData[cat]) {
			if (professionData[cat][sub].includes(selectedFinalChoice)) {
				selectedCategory = cat;
				selectedSubCategory = sub;
				break;
			}
		}
		if (selectedCategory) break;
	}

	if (!selectedCategory && selectedFinalChoice) {
		selectedCategory = 'Custom';
		selectedSubCategory = 'Custom';
	}

	// -------------------------
	// Top-Level View
	// -------------------------
	function renderTopLevel() {
		professionSection.innerHTML = `
			<h2>Select a Profession Category</h2>
			<div id="training-profession-categories" class="button-row">
				${Object.keys(professionData).map(category => `
					<button class="category-button${category === selectedCategory ? ' selected' : ''}" data-category="${category}">
						${topLevelEmojis[category]} ${category}
					</button>`).join('')}
				<button class="category-button${selectedCategory === 'Custom' ? ' selected' : ''}" data-category="Custom">🛠️ Custom</button>
			</div>
			<div id="training-professioncustom-category" class="${selectedCategory === 'Custom' ? '' : 'hidden'}">
				<input type="text" id="training-professioncustom-category-input" placeholder="Enter custom profession..." value="${selectedFinalChoice || ''}">
				<button id="training-professionsubmit-custom-category" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-professioncancel-custom-category" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		dom.show(professionSection);

		document.getElementById('training-profession-categories').onclick = e => {
			if (e.target.matches('[data-category]')) {
				const category = e.target.dataset.category;
				if (category === 'Custom') {
					dom.show(document.getElementById('training-professioncustom-category'));
				} else {
					professionSelection.category = category;
					renderSubCategories(category);
				}
			}
		};

		document.getElementById('training-professionsubmit-custom-category').onclick = () => {
			state.profession = document.getElementById('training-professioncustom-category-input').value.trim() || 'Custom';
			console.log("Profession saved:", state.profession);
			returnToMenu();
		};

		document.getElementById('training-professioncancel-custom-category').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Renders subcategory options for a given category.
	 */
	function renderSubCategories(category) {
		const subCategories = professionData[category];

		professionSection.innerHTML = `
			<h2>Select a Sub-Category in ${category}</h2>
			<div id="training-profession-subcategories" class="button-row">
				${Object.keys(subCategories).map(sub => `
					<button class="category-button${sub === selectedSubCategory ? ' selected' : ''}" data-subcategory="${sub}">
						${subCategoryEmojis[sub]} ${sub}
					</button>`).join('')}
				<button class="category-button${selectedSubCategory === 'Custom' ? ' selected' : ''}" data-subcategory="Custom">🛠️ Custom</button>
			</div>
			<div id="training-professioncustom-subcategory" class="${selectedSubCategory === 'Custom' ? '' : 'hidden'}">
				<input type="text" id="training-professioncustom-subcategory-input" placeholder="Enter custom subcategory..." value="${selectedFinalChoice || ''}">
				<button id="training-professionsubmit-custom-subcategory" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-professioncancel-custom-subcategory" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-profession-subcategories').onclick = e => {
			if (e.target.matches('[data-subcategory]')) {
				const sub = e.target.dataset.subcategory;
				if (sub === 'Custom') {
					dom.show(document.getElementById('training-professioncustom-subcategory'));
				} else {
					professionSelection.subCategory = sub;
					renderFinalChoices(category, sub);
				}
			}
		};

		document.getElementById('training-professionsubmit-custom-subcategory').onclick = () => {
			state.profession = document.getElementById('training-professioncustom-subcategory-input').value.trim() || 'Custom';
			console.log("Profession saved:", state.profession);
			returnToMenu();
		};

		document.getElementById('training-professioncancel-custom-subcategory').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Renders final profession selection and saves it to global state.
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
				<button class="category-button${!choices.includes(selectedChoice) && selectedChoice ? ' selected' : ''}" data-choice="Custom">🛠️ Custom</button>
			</div>
			<div id="training-professioncustom-choice" class="${selectedChoice && !choices.includes(selectedChoice) ? '' : 'hidden'}">
				<input type="text" id="training-professioncustom-choice-input" placeholder="Enter custom profession..." value="${selectedChoice && !choices.includes(selectedChoice) ? selectedChoice : ''}">
			</div>
			<div>
				<button id="training-professionsubmit-profession" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-professioncancel-profession" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-profession-choices').onclick = e => {
			if (e.target.matches('[data-choice]')) {
				selectedChoice = e.target.dataset.choice;
				professionSection.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('selected'));
				e.target.classList.add('selected');
				dom.toggle(document.getElementById('training-professioncustom-choice'), selectedChoice === 'Custom');
			}
		};

		document.getElementById('training-professionsubmit-profession').onclick = () => {
			if (selectedChoice === 'Custom') {
				const custom = document.getElementById('training-professioncustom-choice-input').value.trim() || 'Custom';
				state.profession = custom;
			} else if (selectedChoice) {
				state.profession = selectedChoice;
			} else {
				alert("Please select a profession before submitting.");
				return;
			}
			console.log("Profession saved:", state.profession);
			returnToMenu();
		};

		document.getElementById('training-professioncancel-profession').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Exits to the main training menu view.
	 */
	function returnToMenu() {
		dom.hide(professionSection);
		dom.show(document.getElementById("training-start-section"));
	}

	// Entry point
	renderTopLevel();
}
