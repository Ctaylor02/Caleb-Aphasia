/**
 * File: js/forms/training/views/hobbyView.js
 * Description: Displays a multi-level list of hobby options. The flow is:
 *              1. Top-level category selection (four fixed + custom)
 *              2. Sub-category selection (four per top-level; if not available,
 *                 a custom option is provided)
 *              3. Final choice selection (four choices per sub-category + custom)
 *              Custom inputs at any level allow the user to enter their own value.
 *              Once a final hobby is chosen, state.hobby is set as a string and the view advances.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the hobby selection interface as a multi-step process:
 * Top-level category → Sub-category → Final choice.
 *
 * @returns {void}
 */
export function createHobbyView() {
	const hobbySection = document.getElementById("training-hobby-section");
	let hobbySelection = {};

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
	
	// state.hobby holds the final choice, e.g., "Photography"
	const selectedFinalChoice  = state.hobby;
	let selectedCategory = null;
	let selectedSubCategory = null;

	// Loop through hobbyData to find the matching category and subcategory
	for (const category in hobbyData) {
		for (const subCategory in hobbyData[category]) {
			if (hobbyData[category][subCategory].includes(selectedFinalChoice )) {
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
		"Creative & Artistic": "🎨",
		"Physical & Active": "🏃",
		"Entertainment & Play": "🎮",
		"Relaxing & Mindful": "🧘",
		"Custom": "🛠️"
	};

	// Mapping for sub-category emojis.
	const subCategoryEmojis = {
		"Visual Arts": "🖼️",
		"Writing & Language": "✍️",
		"Music & Performance": "🎭",
		"Handwork": "🧵",
		"Outdoor Activities": "🏞️",
		"Fitness & Sports": "🏋️",
		"Movement & Dance": "💃",
		"Games": "🎲",
		"Media": "🎬",
		"Tech & Gadgets": "📱",
		"Leisure": "🛍️",
		"Solo Chill": "😌",
		"With Pets": "🐾",
		"Helping Others": "🤝",
		"Learning": "📚",
		"Custom": "🛠️"
	};

	// Mapping for final choice emojis.
	const finalChoiceEmojis = {
		// Creative / Artistic > Visual Arts
		"Art & Crafts": "🎨",
		"Painting/Drawing": "🖌️",
		"Photography": "📷",
		"Graphic Design": "🖥️",
		// Writing & Language
		"Writing": "✍️",
		"Reading": "📚",
		"Learning Languages": "🗣️",
		"History": "🏛️",
		// Music & Performance
		"Music": "🎵",
		"Public Speaking": "🎤",
		"Dancing": "💃",
		"Theater": "🎭",
		// Handwork
		"Knitting/Sewing": "🧶",
		"Cooking/Baking": "🍳",
		"DIY Projects": "🔨",
		"Woodworking": "🪚",
		// Physical / Active > Outdoor Activities
		"Hiking": "🥾",
		"Gardening": "🌱",
		"Fishing": "🎣",
		"Camping": "⛺",
		// Fitness & Sports
		"Yoga & Meditation": "🧘",
		"Swimming": "🏊",
		"Golf": "🏌️",
		"Team Sports": "⚽",
		// Movement & Dance
		"Martial Arts": "🥋",
		"Gym Workouts": "🏋️",
		"Rock Climbing": "🧗",
		// Entertainment / Play > Games
		"Board Games": "🎲",
		"Video Games": "🎮",
		"Card Games": "🃏",
		"Tabletop RPGs": "🧙",
		// Media
		"Movies & TV": "🎬",
		"Podcasts": "🎙️",
		"Stand-Up Comedy": "😂",
		"Anime": "🎌",
		// Tech & Gadgets
		"Technology & Gadgets": "📱",
		"Smart Home Hacking": "🏠",
		"Drones": "🚁",
		"Virtual Reality": "🕶️",
		// Leisure
		"Shopping": "🛍️",
		"Traveling": "✈️",
		"Amusement Parks": "🎡",
		"Food Tasting": "🍽️",
		// Relaxing / Mindful > Solo Chill
		"Journaling": "📝",
		"Puzzles": "🧩",
		// With Pets
		"Pet Training": "🐕",
		"Pet Photography": "📷",
		"Playing with Pets": "🐶",
		"Animal Rescue": "❤️",
		// Helping Others
		"Volunteering": "🤝",
		"Community Gardening": "🌱",
		"Tutoring": "👩‍🏫",
		"Fundraising": "💰",
		// Learning
		"Skill Building": "📈",
		"Documentaries": "🎥",
		"Online Courses": "💻",
		"Custom": "🛠️"
	};
	
	/**
	 * Render the top-level category selection.
	 */
	function renderTopLevel() {
		let selectedChoice = selectedFinalChoice || '';
		hobbySection.innerHTML = `
			<h2>Select a Hobby Category</h2>
			<div id="training-hobby-categories" class="button-row">
				${Object.keys(hobbyData).map(category => `
					<button class="category-button${category === selectedCategory ? ' selected' : ''}" data-category="${category}">
						${topLevelEmojis[category]} ${category}
					</button>`).join('')}
				<button class="category-button${selectedCategory && !hobbyData[selectedCategory] ? ' selected' : ''}" data-category="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-category" class="${selectedCategory && !hobbyData[selectedCategory] ? '' : 'hidden'}">
				<input type="text" id="training-custom-category-input" placeholder="Enter custom hobby..." value="${selectedCategory && !hobbyData[selectedCategory] ? selectedChoice : ''}">
				<button id="training-submit-custom-category" class="menu-button">Next</button>
			</div>
		`;

		dom.show(hobbySection);

		document.getElementById('training-hobby-categories').onclick = e => {
			if (e.target.matches('[data-category]')) {
				const category = e.target.dataset.category;
				if (category === 'Custom') {
					dom.show(document.getElementById('training-custom-category'));
				} else {
					hobbySelection.category = category;
					renderSubCategories(category);
				}
			}
		};

		document.getElementById('training-submit-custom-category').onclick = () => {
			hobbySelection.category = document.getElementById('training-custom-category-input').value.trim() || 'Custom';
			state.hobby = hobbySelection.category;
			returnToMenu();
		};
	}

	/**
	 * Renders sub-category options based on selected top-level category.
	 *
	 * @param {string} category - The selected top-level category.
	 */
	function renderSubCategories(category) {
		const subCategories = hobbyData[category];
		let selectedChoice = selectedFinalChoice || '';
		hobbySection.innerHTML = `
			<h2>Select a Sub-Category in ${category}</h2>
			<div id="training-hobby-subcategories" class="button-row">
				${Object.keys(subCategories).map(sub => `
					<button class="category-button${sub === selectedSubCategory ? ' selected' : ''}" data-subcategory="${sub}">
						${subCategoryEmojis[sub]} ${sub}
					</button>`).join('')}
				<button class="category-button${selectedSubCategory && !subCategories[selectedSubCategory] ? ' selected' : ''}" data-subcategory="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-subcategory" class="${selectedSubCategory && !subCategories[selectedSubCategory] ? '' : 'hidden'}">
				<input type="text" id="training-custom-subcategory-input" placeholder="Enter custom hobby..." value="${selectedSubCategory && !subCategories[selectedSubCategory] ? selectedChoice : ''}">
				<button id="training-submit-custom-subcategory" class="menu-button">Next</button>
			</div>
		`;

		document.getElementById('training-hobby-subcategories').onclick = e => {
			if (e.target.matches('[data-subcategory]')) {
				const sub = e.target.dataset.subcategory;
				if (sub === 'Custom') {
					dom.show(document.getElementById('training-custom-subcategory'));
				} else {
					hobbySelection.subCategory = sub;
					renderFinalChoices(category, sub);
				}
			}
		};

		document.getElementById('training-submit-custom-subcategory').onclick = () => {
			hobbySelection.subCategory = document.getElementById('training-custom-subcategory-input').value.trim() || 'Custom';
			renderFinalChoices(category, hobbySelection.subCategory);
		};
	}

	/**
	 * Renders final profession choices and saves selected option to state.
	 *
	 * @param {string} category - The top-level category.
	 * @param {string} subCategory - The chosen sub-category.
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
				<button class="category-button${selectedChoice && !choices.includes(selectedChoice) ? ' selected' : ''}" data-choice="Custom">🛠️ Custom</button>
			</div>
			<div id="training-custom-choice" class="${selectedChoice && !choices.includes(selectedChoice) ? '' : 'hidden'}">
				<input type="text" id="training-custom-choice-input" placeholder="Enter custom hobby..." value="${selectedChoice && !choices.includes(selectedChoice) ? selectedChoice : ''}">
			</div>
			<div>
				<button id="training-submit-hobby" class="menu-button-negative">
					<i class="fas fa-check icon-left"></i> Submit and Return
				</button>
				<button id="training-cancel-hobby" class="menu-button">
					<i class="fas fa-times icon-left"></i> Cancel and Return
				</button>
			</div>
		`;

		document.getElementById('training-hobby-choices').onclick = e => {
			if (e.target.matches('[data-choice]')) {
				selectedChoice = e.target.dataset.choice;
				hobbySection.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('selected'));
				e.target.classList.add('selected');
				dom.toggle(document.getElementById('training-custom-choice'), selectedChoice === 'Custom');
			}
		};

		document.getElementById('training-submit-hobby').onclick = () => {
			if (selectedChoice === 'Custom') {
				const customHobby = document.getElementById('training-custom-choice-input').value.trim() || 'Custom';
				state.hobby = customHobby;
			} else if (selectedChoice) {
				state.hobby = selectedChoice;
			} else {
				alert("Please select a hobby before submitting.");
				return;
			}
			console.log('Hobby saved:', state.hobby);
			returnToMenu();
		};

		document.getElementById('training-cancel-hobby').onclick = () => {
			returnToMenu();
		};
	}

	function returnToMenu() {
		dom.hide(hobbySection);
		dom.show(document.getElementById("training-start-section"));
	}

	renderTopLevel();
}