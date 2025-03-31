/**
 * File: js/forms/training/views/familyView.js
 * Description: Displays and manages the family information view in the training flow, including dynamic entry of spouse, kids, pets, and other family members.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state object to store user-provided family information
import state from '../../../utils/state.js';

// Import next view logic (hobby selection)
import { createHobbyView } from './hobbyView.js';

// Import utility functions for showing and hiding DOM elements
import * as dom from '../utils/dom.js';

/**
 * Initializes and renders the family information screen.
 * Handles dynamic sections for spouse, kids, pets, and other family,
 * and saves the data to global state before advancing.
 * 
 * @returns {void}
 */
export function createFamilyView() {
	const familySection = document.getElementById("family-section");

	// Set up initial inner HTML structure
	familySection.innerHTML = `
		<h2>👨‍👩‍👧‍👦 Family Information</h2>

		<div id="spouse-section" class="family-subsection">
			<h3>💑 Spouse / Partner</h3>
			<div class="button-row">
				<button class="form-button" data-spouse="None">🧍 Single</button>
				<button class="form-button" data-spouse="Husband">🤵‍♂️ Husband</button>
				<button class="form-button" data-spouse="Wife">👰‍♀️ Wife</button>
				<button class="form-button" data-spouse="Partner">🧑‍🤝‍🧑 Unmarried Partner</button>
			</div>
			<div id="spouse-name-section" class="hidden">
				<input type="text" id="spouse-name" placeholder="Spouse/Partner Name">
				<select id="partner-title" class="hidden">
					<option selected disabled>Select Partner Title...</option>
					<option value="Boyfriend">👨 Boyfriend</option>
					<option value="Girlfriend">👩 Girlfriend</option>
					<option value="Other">❓ Other</option>
				</select>
			</div>
		</div>

		<div id="kids-section" class="family-subsection">
			<h3>👶 Kids 
				<div class="number-input-container">
					<input type="number" id="kids-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="kids-details"></div>
		</div>

		<div id="pets-section" class="family-subsection">
			<h3>🐾 Pets 
				<div class="number-input-container">
					<input type="number" id="pets-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="pets-details"></div>
		</div>

		<div id="others-section" class="family-subsection">
			<h3>👥 Other Family Members
				<div class="number-input-container">
					<input type="number" id="others-count" value="0" min="0" class="number-styled" readonly>
					<div class="arrow-container">
						<button class="small-counter-button increment">🔼</button>
						<button class="small-counter-button decrement">🔽</button>
					</div>
				</div>
			</h3>
			<div id="others-details"></div>
		</div>

		<button id="family-next" class="menu-button">Next</button>
	`;

	dom.show(familySection);

	// Hide spouse/kids section if user is a child
	if (state.ageGroup === 'Child') {
		dom.hide(document.getElementById('spouse-section'));
		dom.hide(document.getElementById('kids-section'));
	}

	// Spouse selection and conditional input logic
	let spouseSelection = 'None';

	const spouseButtons = familySection.querySelectorAll('#spouse-section .form-button');

	spouseButtons.forEach(btn => btn.onclick = () => {
		spouseSelection = btn.dataset.spouse;

		spouseButtons.forEach(b => b.classList.remove('selected'));
		btn.classList.add('selected');

		const spouseNameSection = document.getElementById('spouse-name-section');
		const partnerTitle = document.getElementById('partner-title');

		dom.show(spouseNameSection);
		partnerTitle.classList.toggle('hidden', spouseSelection !== 'Partner');

		state.spouse = {
			type: spouseSelection,
			name: '',
			title: ''
		};

		if (spouseSelection === 'None') {
			dom.hide(spouseNameSection);
		}
	});

	/**
	 * Sets up increment/decrement logic for family count selectors.
	 * Dynamically generates detailed inputs based on count.
	 * 
	 * @param {string} inputId - The ID of the number input field.
	 * @param {string} detailsId - The ID of the container to render detail inputs into.
	 * @param {string} type - The type of entity being configured (e.g., 'kid', 'pet', 'relation').
	 * @param {Array<string>} options - Selectable options for the type dropdown.
	 */
	const setupCounter = (inputId, detailsId, type, options = []) => {
		const inputContainer = document.getElementById(inputId).parentElement;
		const input = document.getElementById(inputId);
		const incBtn = inputContainer.querySelector('.increment');
		const decBtn = inputContainer.querySelector('.decrement');

		const generateDetails = () => {
			const count = +input.value;
			const container = document.getElementById(detailsId);

			container.innerHTML = '';

			for (let i = 0; i < count; i++) {
				let selectHTML = options.map(o => `<option value="${o}">${o}</option>`).join('');

				container.innerHTML += `
					<div class="input-row">
						<select id="${type}-type-${i}">
							<option selected disabled>Select ${type}...</option>
							${selectHTML}
						</select>
						<input type="text" id="${type}-other-${i}" placeholder="If other, specify" class="hidden">
						<input type="text" id="${type}-name-${i}" placeholder="${type} ${i + 1} Name">
					</div>
				`;

				setTimeout(() => {
					const selectElem = document.getElementById(`${type}-type-${i}`);
					const otherInput = document.getElementById(`${type}-other-${i}`);

					selectElem.onchange = () => {
						otherInput.classList.toggle('hidden', selectElem.value !== '❓ Other');
					};
				}, 0);
			}
		};

		incBtn.onclick = () => {
			input.value++;
			generateDetails();
		};

		decBtn.onclick = () => {
			if (input.value > 0) {
				input.value--;
				generateDetails();
			}
		};
	};

	// Setup dynamic sections
	setupCounter('kids-count', 'kids-details', 'kid', ['👦 Boy', '👧 Girl']);
	setupCounter('pets-count', 'pets-details', 'pet', ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐦 Bird', '🦎 Reptile', '❓ Other']);
	setupCounter('others-count', 'others-details', 'relation', [
		'👩 Mother', '👨 Father', '👩 Aunt', '👨 Uncle',
		'👴 Grandfather', '👵 Grandmother', '👦 Brother',
		'👧 Sister', '🧒 Cousin', '❓ Other'
	]);

	// Finalize and continue to next section
	document.getElementById('family-next').onclick = () => {
		const spouseName = document.getElementById('spouse-name')?.value.trim();

		const partnerTitleElem = document.getElementById('partner-title');
		const partnerTitle = partnerTitleElem && !partnerTitleElem.classList.contains('hidden')
			? partnerTitleElem.value
			: '';

		state.spouse = spouseSelection !== 'None'
			? {
				type: spouseSelection,
				name: spouseName,
				title: partnerTitle || ''
			}
			: null;

		state.kids = [];
		state.pets = [];
		state.otherFamily = [];

		const kidsCountElem = document.getElementById('kids-count');
		const petsCountElem = document.getElementById('pets-count');
		const othersCountElem = document.getElementById('others-count');

		const countMapping = {
			kids: kidsCountElem ? +kidsCountElem.value : 0,
			pets: petsCountElem ? +petsCountElem.value : 0,
			relation: othersCountElem ? +othersCountElem.value : 0
		};

		// Gather kid info
		for (let i = 0; i < countMapping.kids; i++) {
			const genderElem = document.getElementById(`kid-type-${i}`);
			const nameElem = document.getElementById(`kid-name-${i}`);

			if (genderElem && nameElem) {
				state.kids.push({
					gender: genderElem.value,
					name: nameElem.value.trim()
				});
			}
		}

		// Gather pet info
		for (let i = 0; i < countMapping.pets; i++) {
			const petTypeElem = document.getElementById(`pet-type-${i}`);
			const petNameElem = document.getElementById(`pet-name-${i}`);
			const petOtherElem = document.getElementById(`pet-other-${i}`);

			if (petTypeElem && petNameElem) {
				state.pets.push({
					type: petTypeElem.value === '❓ Other'
						? (petOtherElem?.value.trim() || 'Unknown')
						: petTypeElem.value,
					name: petNameElem.value.trim()
				});
			}
		}

		// Gather other family info
		for (let i = 0; i < countMapping.relation; i++) {
			const relationTypeElem = document.getElementById(`relation-type-${i}`);
			const relationNameElem = document.getElementById(`relation-name-${i}`);
			const relationOtherElem = document.getElementById(`relation-other-${i}`);

			if (relationTypeElem && relationNameElem) {
				state.otherFamily.push({
					relation: relationTypeElem.value === '❓ Other'
						? (relationOtherElem?.value.trim() || 'Unknown')
						: relationTypeElem.value,
					name: relationNameElem.value.trim()
				});
			}
		}

		console.log("Family profile saved");

		dom.hide(familySection);
		createHobbyView();
	};
}
