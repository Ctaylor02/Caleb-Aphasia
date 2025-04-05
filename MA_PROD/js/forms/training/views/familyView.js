/* =============================================================================
	File: familyView.js
	Path: js/forms/training/views/familyView.js
	Description: Captures structured family info: spouse, kids, pets, and others, using counters.
	Author: Samuel Petrarca
	Created: 2025-03-31
============================================================================= */

import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the full family view UI with empty sections for:
 * - Spouse or partner
 * - Children (with count selector)
 * - Pets (with count selector)
 * - Other family members (with count selector)
 *
 * Sets up the DOM layout only — dynamic behavior and prefills come after.
 */
export function createFamilyView() {
	const familySection = document.getElementById("training-family-section");
	if (!familySection) {
		console.error("Missing #training-family-section — cannot render family view.");
		return;
	}

	// Selection variables
	let spouseSelection = 'None';

	// -------------------------
	// Static HTML layout for all family sections
	// -------------------------
	familySection.innerHTML = `
		<h2>👨‍👩‍👧‍👦 Family Information</h2>

		<!-- SPOUSE / PARTNER SECTION -->
		<div id="training-spouse-section" class="family-subsection">
			<h3>💑 Spouse / Partner</h3>
			<div class="button-row">
				<button class="form-button" data-spouse="None">🧍 Single</button>
				<button class="form-button" data-spouse="Husband">🤵‍♂️ Husband</button>
				<button class="form-button" data-spouse="Wife">👰‍♀️ Wife</button>
				<button class="form-button" data-spouse="Partner">🧑‍🤝‍🧑 Unmarried Partner</button>
			</div>
			<div id="training-spouse-name-section" class="hidden">
				<input type="text" id="training-spouse-name" placeholder="Spouse/Partner Name">
				<select id="training-partner-title" class="hidden">
					<option selected disabled>Select Partner Title...</option>
					<option value="Boyfriend">👨 Boyfriend</option>
					<option value="Girlfriend">👩 Girlfriend</option>
					<option value="Custom">❓ Custom</option>
				</select>
			</div>
		</div>

		<!-- KIDS SECTION -->
		<div id="training-kids-section" class="family-subsection">
			<h3>👶 Kids 
				<div class="number-input-container">
					<input type="number" id="training-kids-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="training-kids-details"></div>
		</div>

		<!-- PETS SECTION -->
		<div id="training-pets-section" class="family-subsection">
			<h3>🐾 Pets 
				<div class="number-input-container">
					<input type="number" id="training-pets-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="training-pets-details"></div>
		</div>

		<!-- OTHER FAMILY MEMBERS SECTION -->
		<div id="training-others-section" class="family-subsection">
			<h3>👥 Other Family Members
				<div class="number-input-container">
					<input type="number" id="training-others-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="training-others-details"></div>
		</div>

		<!-- ACTION BUTTONS -->
		<div>
			<button id="training-submit-family" class="menu-button-negative">
				<i class="fas fa-check icon-left"></i> Submit and Return
			</button>
			<button id="training-cancel-family" class="menu-button">
				<i class="fas fa-times icon-left"></i> Cancel and Return
			</button>
		</div>
	`;

	dom.show(familySection);

	// Hide spouse/kids section if user is a child
	if (state.ageGroup === 'Child') {
		dom.hide(document.getElementById('training-spouse-section'));
		dom.hide(document.getElementById('training-kids-section'));
	}

	/**
	 * Handles visibility logic and value pre-filling for the spouse section,
	 * including spouse type, name, and partner title (if applicable).
	 *
	 * @param {HTMLElement} familySection - Root section containing spouse UI
	 */
	function prefillSpouseSection(familySection) {
		// Hide spouse/kids section for children
		if (state.ageGroup === 'Child') {
			dom.hide(document.getElementById('training-spouse-section'));
			dom.hide(document.getElementById('training-kids-section'));
			return;
		}
		const spouseButtons = familySection.querySelectorAll('#training-spouse-section .form-button');

		// Selection behavior
		spouseButtons.forEach(btn => {
			btn.onclick = () => {
				spouseSelection = btn.dataset.spouse;

				// Update visual selection
				spouseButtons.forEach(b => b.classList.remove('selected'));
				btn.classList.add('selected');

				// Show name + title input if applicable
				const spouseNameSection = document.getElementById('training-spouse-name-section');
				const partnerTitle = document.getElementById('training-partner-title');
				dom.show(spouseNameSection);
				partnerTitle.classList.toggle('hidden', spouseSelection !== 'Partner');

				if (spouseSelection === 'None') {
					dom.hide(spouseNameSection);
				}
			};
		});

		// Pre-populate from state
		if (state.spouse) {
			spouseSelection = state.spouse.type;

			spouseButtons.forEach(btn => {
				if (btn.dataset.spouse === state.spouse.type) {
					btn.classList.add('selected');
				}
			});

			const spouseNameInput = document.getElementById('training-spouse-name');
			const partnerTitleElem = document.getElementById('training-partner-title');

			if (spouseNameInput && state.spouse.name) {
				spouseNameInput.value = state.spouse.name;
			}
			if (partnerTitleElem && state.spouse.title) {
				partnerTitleElem.classList.remove('hidden');
				partnerTitleElem.value = state.spouse.title;
			}
			if (spouseSelection !== 'None') {
				dom.show(document.getElementById('training-spouse-name-section'));
			}
		}
	}
	
	/**
	 * Prefills a dynamic family section (kids, pets, others)
	 * with existing state values and regenerates editable rows.
	 *
	 * @param {string} type - One of 'kid', 'pet', or 'other'
	 * @param {Array<string>} options - Dropdown options
	 * @param {Array<Object>} stateList - Array from state (state.kids, etc.)
	 */
	function prefillGroupSection(type, options, stateList) {
		if (!stateList || stateList.length === 0) return;

		const countId = `training-${type}s-count`;
		const detailsId = `training-${type}s-details`;
		const countInput = document.getElementById(countId);
		const container = document.getElementById(detailsId);

		if (!countInput || !container) return;

		countInput.value = stateList.length;
		container.innerHTML = '';

		stateList.forEach((entry, i) => {
			let selectedVal = type === 'pet' ? entry.type :
						  type === 'other' ? entry.relation :
						  entry.gender;

			const isCustom = !options.includes(selectedVal);
			let selectHTML = options.map(opt => {
				const match = (opt === selectedVal) || (isCustom && opt === '❓ Custom');
				return `<option value="${opt}" ${match ? 'selected' : ''}>${opt}</option>`;
			}).join('');

			let customVal = isCustom
				? (type === 'pet' ? entry.type : entry.relation)
				: '';
			let nameVal = entry.name;

			container.innerHTML += `
				<div class="input-row">
					<select id="training-${type}-type-${i}">
						<option selected disabled>Select ${type}...</option>
						${selectHTML}
					</select>
					<input type="text" id="training-${type}-custom-${i}" placeholder="If custom, specify" class="training-custom-input ${isCustom ? '' : 'hidden'}" value="${customVal}">
					<input type="text" id="training-${type}-name-${i}" placeholder="${type} ${i + 1} Name" value="${nameVal}">
				</div>
			`;
		});

		// Attach event listeners for toggling custom inputs
		const rows = container.querySelectorAll('.input-row');
		rows.forEach(row => {
			const select = row.querySelector('select');
			const customInput = row.querySelector('.training-custom-input');
			select.addEventListener('change', () => {
				customInput.classList.toggle('hidden', select.value !== '❓ Custom');
			});
		});
	}

	/**
	 * Sets up dynamic counter-based UI for family entity groups (kids, pets, others).
	 * Renders an editable row for each item, including:
	 * - A dropdown for type/gender/others
	 * - An optional "Other" input field
	 * - A name input
	 *
	 * This function is reused for each configurable group.
	 *
	 * @param {string} inputId - ID of the number input (e.g., 'training-kids-count')
	 * @param {string} detailsId - ID of the container to hold generated rows
	 * @param {string} type - Prefix type ('kid', 'pet', 'other') used in ID naming
	 * @param {Array<string>} options - Array of dropdown options for that group
	 */
	const setupCounter = (inputId, detailsId, type, options = []) => {
		const input = document.getElementById(inputId);
		if (!input) {
			console.warn(`Missing input element for counter: ${inputId}`);
			return;
		}

		const inputContainer = input.parentElement;
		const incBtn = inputContainer.querySelector('.increment');
		const decBtn = inputContainer.querySelector('.decrement');

		/**
		 * Clears and regenerates the detail input rows based on current count.
		 */
		const generateDetails = () => {
			const count = +input.value;
			const container = document.getElementById(detailsId);
			container.innerHTML = '';

			for (let i = 0; i < count; i++) {
				const row = document.createElement('div');
				row.className = 'input-row';

				const select = document.createElement('select');
				select.id = `training-${type}-type-${i}`;
				select.innerHTML = `<option selected disabled>Select ${type}...</option>` +
					options.map(o => `<option value="${o}">${o}</option>`).join('');

				const customInput = document.createElement('input');
				customInput.type = 'text';
				customInput.id = `training-${type}-custom-${i}`;
				customInput.placeholder = 'If custom, specify';
				customInput.className = 'training-custom-input hidden';

				const nameInput = document.createElement('input');
				nameInput.type = 'text';
				nameInput.id = `training-${type}-name-${i}`;
				nameInput.placeholder = `${type} ${i + 1} Name`;

				// Attach event listener for toggling the custom input
				select.addEventListener('change', () => {
					customInput.classList.toggle('hidden', select.value !== '❓ Custom');
				});

				row.appendChild(select);
				row.appendChild(customInput);
				row.appendChild(nameInput);
				container.appendChild(row);
			}
		};


		// Increment count and regenerate rows
		incBtn.onclick = () => {
			input.value = +input.value + 1;
			generateDetails();
		};

		// Decrement count if above 0 and regenerate rows
		decBtn.onclick = () => {
			if (+input.value > 0) {
				input.value = +input.value - 1;
				generateDetails();
			}
		};
	};
	// Set up counters and prefill UI
	setupCounter('training-kids-count', 'training-kids-details', 'kid', ['👦 Boy', '👧 Girl']);
	setupCounter('training-pets-count', 'training-pets-details', 'pet', ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐦 Bird', '🦎 Reptile', '❓ Custom']);
	setupCounter('training-others-count', 'training-others-details', 'other', ['👩 Mother', '👨 Father', '👩 Aunt', '👨 Uncle', '👶 Grandson', '👶 Granddaughter','👦 Brother', '👧 Sister', '🧒 Cousin', '❓ Custom']);

	prefillSpouseSection(familySection);
	prefillGroupSection('kid', ['👦 Boy', '👧 Girl'], state.kids);
	prefillGroupSection('pet', ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐦 Bird', '🦎 Reptile', '❓ Custom'], state.pets);
	prefillGroupSection('other', ['👩 Mother', '👨 Father', '👩 Aunt', '👨 Uncle', '👶 Grandson', '👶 Granddaughter', '👦 Brother', '👧 Sister', '🧒 Cousin', '❓ Custom'], state.otherFamily);

	document.getElementById('training-submit-family').onclick = () => {
		saveFamilyProfile(spouseSelection);
		returnToMenu();
	};

	document.getElementById('training-cancel-family').onclick = returnToMenu;

	function returnToMenu() {
		dom.hide(familySection);
		dom.show(document.getElementById("training-start-section"));
	}
}

/**
 * Saves the current inputs from the family section into global state.
 * 
 * @param {string} spouseSelection - Selected spouse type.
 */
function saveFamilyProfile(spouseSelection) {
	const spouseName = document.getElementById('training-spouse-name')?.value.trim() || "";
	const partnerTitleElem = document.getElementById('training-partner-title');
	const partnerTitle = partnerTitleElem && !partnerTitleElem.classList.contains('hidden')
		? partnerTitleElem.value
		: "";

	state.spouse = {
		type: spouseSelection,
		name: spouseName,
		title: partnerTitle
	};

	state.kids = readGroupInputs('kid');
	state.pets = readGroupInputs('pet');
	state.otherFamily = readGroupInputs('other');

	console.log("Family profile saved:", {
		spouse: state.spouse,
		kids: state.kids,
		pets: state.pets,
		otherFamily: state.otherFamily
	});
}

/**
 * Reads a dynamic group (kid, pet, or others) from the DOM into state.
 * 
 * @param {string} type - 'kid' | 'pet' | 'other'
 * @returns {Array<Object>} - Parsed entries for that group
 */
function readGroupInputs(type) {
	const countElem = document.getElementById(`training-${type}s-count`);
	const count = countElem ? +countElem.value : 0;
	const entries = [];

	for (let i = 0; i < count; i++) {
		const typeElem = document.getElementById(`training-${type}-type-${i}`);
		const nameElem = document.getElementById(`training-${type}-name-${i}`);
		const customElem = document.getElementById(`training-${type}-custom-${i}`);

		if (!typeElem || !nameElem) continue;

		const isCustom = typeElem.value === '❓ Custom';
		const finalType = isCustom ? (customElem?.value.trim() || 'Unknown') : typeElem.value;

		if (type === 'kid') {
			entries.push({ gender: finalType, name: nameElem.value.trim() });
		} else if (type === 'pet') {
			entries.push({ type: finalType, name: nameElem.value.trim() });
		} else if (type === 'other') {
			entries.push({ relation: finalType, name: nameElem.value.trim() });
		}
	}

	return entries;
}

