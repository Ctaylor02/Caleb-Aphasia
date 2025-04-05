/* =============================================================================
  File: hobbyView.js
  Path: js/forms/training/views/hobbyView.js
  Description: Handles hobby selection and optional custom entry.
  Author: Samuel Petrarca
  Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the hobby selection interface as a three-step decision tree:
 * Top-level category → Sub-category → Final hobby.
 */
export function createHobbyView() {
	const hobbySection = document.getElementById("training-hobby-section");
	if (!hobbySection) {
		console.error("Missing #training-hobby-section — cannot render hobby view.");
		return;
	}

	let hobbySelection = {};
	const selectedFinalChoice = state.hobby;
	let selectedCategory = null;
	let selectedSubCategory = null;

	// -------------------------
	// Hobby Category Tree
	// -------------------------
	const hobbyData = {
		"Creative & Artistic": {
			"Visual Arts": ["Art & Crafts", "Painting/Drawing", "Photography", "Graphic Design"],
			"Writing & Language": ["Writing", "Reading", "Learning Languages", "History"],
			"Music & Performance": ["Music", "Public Speaking", "Dancing", "Theater"],
			"Handwork": ["Knitting/Sewing", "Cooking/Baking", "DIY Projects", "Woodworking"]
		},
		"Physical & Active": {
			"Outdoor Activities": ["Hiking", "Gardening", "Fishing", "Camping"],
			"Fitness & Sports": ["Yoga & Meditation", "Swimming", "Golf", "Team Sports"],
			"Movement & Dance": ["Dancing", "Martial Arts", "Gym Workouts", "Rock Climbing"]
		},
		"Entertainment & Play": {
			"Games": ["Board Games", "Video Games", "Card Games", "Tabletop RPGs"],
			"Media": ["Movies & TV", "Podcasts", "Stand-Up Comedy", "Anime"],
			"Tech & Gadgets": ["Technology & Gadgets", "Smart Home Hacking", "Drones", "Virtual Reality"],
			"Leisure": ["Shopping", "Traveling", "Amusement Parks", "Food Tasting"]
		},
		"Relaxing & Mindful": {
			"Solo Chill": ["Reading", "Journaling", "Yoga & Meditation", "Puzzles"],
			"With Pets": ["Pet Training", "Pet Photography", "Playing with Pets", "Animal Rescue"],
			"Helping Others": ["Volunteering", "Community Gardening", "Tutoring", "Fundraising"],
			"Learning": ["History", "Skill Building", "Documentaries", "Online Courses"]
		}
	};

	// -------------------------
	// Emoji Maps
	// -------------------------
	const topLevelEmojis = {
		"Creative & Artistic": "🎨",
		"Physical & Active": "🏃",
		"Entertainment & Play": "🎮",
		"Relaxing & Mindful": "🧘",
		"Custom": "🛠️"
	};

	const subCategoryEmojis = {
		"Visual Arts": "🖼️", "Writing & Language": "✍️", "Music & Performance": "🎭", "Handwork": "🧵",
		"Outdoor Activities": "🏞️", "Fitness & Sports": "🏋️", "Movement & Dance": "💃",
		"Games": "🎲", "Media": "🎬", "Tech & Gadgets": "📱", "Leisure": "🛍️",
		"Solo Chill": "😌", "With Pets": "🐾", "Helping Others": "🤝", "Learning": "📚",
		"Custom": "🛠️"
	};

	const finalChoiceEmojis = {
		"Art & Crafts": "🎨", "Painting/Drawing": "🖌️", "Photography": "📷", "Graphic Design": "🖥️",
		"Writing": "✍️", "Reading": "📚", "Learning Languages": "🗣️", "History": "🏛️",
		"Music": "🎵", "Public Speaking": "🎤", "Dancing": "💃", "Theater": "🎭",
		"Knitting/Sewing": "🧶", "Cooking/Baking": "🍳", "DIY Projects": "🔨", "Woodworking": "🪚",
		"Hiking": "🥾", "Gardening": "🌱", "Fishing": "🎣", "Camping": "⛺",
		"Yoga & Meditation": "🧘", "Swimming": "🏊", "Golf": "🏌️", "Team Sports": "⚽",
		"Martial Arts": "🥋", "Gym Workouts": "🏋️", "Rock Climbing": "🧗",
		"Board Games": "🎲", "Video Games": "🎮", "Card Games": "🃏", "Tabletop RPGs": "🧙",
		"Movies & TV": "🎬", "Podcasts": "🎙️", "Stand-Up Comedy": "😂", "Anime": "🎌",
		"Technology & Gadgets": "📱", "Smart Home Hacking": "🏠", "Drones": "🚁", "Virtual Reality": "🕶️",
		"Shopping": "🛍️", "Traveling": "✈️", "Amusement Parks": "🎡", "Food Tasting": "🍽️",
		"Journaling": "📝", "Puzzles": "🧩",
		"Pet Training": "🐕", "Pet Photography": "📷", "Playing with Pets": "🐶", "Animal Rescue": "❤️",
		"Volunteering": "🤝", "Community Gardening": "🌱", "Tutoring": "👩‍🏫", "Fundraising": "💰",
		"Skill Building": "📈", "Documentaries": "🎥", "Online Courses": "💻",
		"Custom": "🛠️"
	};

	// -------------------------
	// Preselection recovery
	// -------------------------
	for (const cat in hobbyData) {
		for (const sub in hobbyData[cat]) {
			if (hobbyData[cat][sub].includes(selectedFinalChoice)) {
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
		hobbySection.innerHTML = `
			<h2>Select a Hobby Category</h2>
			<div id="training-hobby-categories" class="button-row">
				${Object.keys(hobbyData).map(category => `
					<button class="category-button${category === selectedCategory ? ' selected' : ''}" data-category="${category}">
						${topLevelEmojis[category]} ${category}
					</button>`).join('')}
				<button class="category-button${selectedCategory === 'Custom' ? ' selected' : ''}" data-category="Custom">🛠️ Custom</button>
			</div>
			<div id="training-hobby-custom-category" class="${selectedCategory === 'Custom' ? '' : 'hidden'}">
				<input type="text" id="training-hobby-custom-category-input" placeholder="Enter custom hobby..." value="${selectedFinalChoice || ''}">
				<button id="training-hobby-submit-custom-category" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-hobby-cancel-custom-category" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		dom.show(hobbySection);

		document.getElementById('training-hobby-categories').onclick = e => {
			if (e.target.matches('[data-category]')) {
				const category = e.target.dataset.category;
				if (category === 'Custom') {
					dom.show(document.getElementById('training-hobby-custom-category'));
				} else {
					hobbySelection.category = category;
					renderSubCategories(category);
				}
			}
		};

		document.getElementById('training-hobby-submit-custom-category').onclick = () => {
			state.hobby = document.getElementById('training-hobby-custom-category-input').value.trim() || 'Custom';
			console.log("Hobby saved:", state.hobby);
			returnToMenu();
		};

		document.getElementById('training-hobby-cancel-custom-category').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Renders subcategory options for a given category.
	 */
	function renderSubCategories(category) {
		const subCategories = hobbyData[category];

		hobbySection.innerHTML = `
			<h2>Select a Sub-Category in ${category}</h2>
			<div id="training-hobby-subcategories" class="button-row">
				${Object.keys(subCategories).map(sub => `
					<button class="category-button${sub === selectedSubCategory ? ' selected' : ''}" data-subcategory="${sub}">
						${subCategoryEmojis[sub]} ${sub}
					</button>`).join('')}
				<button class="category-button${selectedSubCategory === 'Custom' ? ' selected' : ''}" data-subcategory="Custom">🛠️ Custom</button>
			</div>
			<div id="training-hobby-custom-subcategory" class="${selectedSubCategory === 'Custom' ? '' : 'hidden'}">
				<input type="text" id="training-hobby-custom-subcategory-input" placeholder="Enter custom subcategory..." value="${selectedFinalChoice || ''}">
				<button id="training-hobby-submit-custom-subcategory" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-hobby-cancel-custom-subcategory" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-hobby-subcategories').onclick = e => {
			if (e.target.matches('[data-subcategory]')) {
				const sub = e.target.dataset.subcategory;
				if (sub === 'Custom') {
					dom.show(document.getElementById('training-hobby-custom-subcategory'));
				} else {
					hobbySelection.subCategory = sub;
					renderFinalChoices(category, sub);
				}
			}
		};

		document.getElementById('training-hobby-submit-custom-subcategory').onclick = () => {
			state.hobby = document.getElementById('training-hobby-custom-subcategory-input').value.trim() || 'Custom';
			console.log("Hobby saved:", state.hobby);
			returnToMenu();
		};

		document.getElementById('training-hobby-cancel-custom-subcategory').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Renders final hobby selection and saves it to global state.
	 */
	function renderFinalChoices(category, subCategory) {
		const choices = hobbyData[category]?.[subCategory] || [];
		let selectedChoice = selectedFinalChoice || '';

		hobbySection.innerHTML = `
			<h2>Select a Hobby in ${subCategory}</h2>
			<div id="training-hobby-choices" class="button-row">
				${choices.map(choice => `
					<button class="category-button${choice === selectedChoice ? ' selected' : ''}" data-choice="${choice}">
						${finalChoiceEmojis[choice]} ${choice}
					</button>`).join('')}
				<button class="category-button${!choices.includes(selectedChoice) && selectedChoice ? ' selected' : ''}" data-choice="Custom">🛠️ Custom</button>
			</div>
			<div id="training-hobby-custom-choice" class="${selectedChoice && !choices.includes(selectedChoice) ? '' : 'hidden'}">
				<input type="text" id="training-hobby-custom-choice-input" placeholder="Enter custom hobby..." value="${selectedChoice && !choices.includes(selectedChoice) ? selectedChoice : ''}">
			</div>
			<div>
				<button id="training-hobby-submit-hobby" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-hobby-cancel-hobby" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-hobby-choices').onclick = e => {
			if (e.target.matches('[data-choice]')) {
				selectedChoice = e.target.dataset.choice;
				hobbySection.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('selected'));
				e.target.classList.add('selected');
				dom.toggle(document.getElementById('training-hobby-custom-choice'), selectedChoice === 'Custom');
			}
		};

		document.getElementById('training-hobby-submit-hobby').onclick = () => {
			if (selectedChoice === 'Custom') {
				const custom = document.getElementById('training-hobby-custom-choice-input').value.trim() || 'Custom';
				state.hobby = custom;
			} else if (selectedChoice) {
				state.hobby = selectedChoice;
			} else {
				alert("Please select a hobby before submitting.");
				return;
			}
			console.log("Hobby saved:", state.hobby);
			returnToMenu();
		};

		document.getElementById('training-hobby-cancel-hobby').onclick = () => {
			returnToMenu();
		};
	}

	/**
	 * Exits to the main training menu view.
	 */
	function returnToMenu() {
		dom.hide(hobbySection);
		dom.show(document.getElementById("training-start-section"));
	}

	// Entry point
	renderTopLevel();
}
