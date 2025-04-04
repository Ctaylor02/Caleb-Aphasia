/**
 * File: js/forms/training/views/familyView.js
 * Description: Manages detailed family information input, including spouse, kids, pets, and other family members, with submission returning to the training menu.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state object to store user-provided family information
import state from '../../../utils/state.js';

// Import utility function for showing and hiding DOM elements
import * as dom from '../../../utils/dom.js';

/**
 * Initializes and renders the family information view with dynamic inputs.
 * Adds a submit and cancel button to return to the menu after submission.
 */
export function createFamilyView() {
	const familySection = document.getElementById("training-family-section");

	// Set up initial inner HTML structure
	familySection.innerHTML = `
		<h2>👨‍👩‍👧‍👦 Family Information</h2>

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
					<option value="Other">❓ Other</option>
				</select>
			</div>
		</div>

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
						<select id="training-${type}-type-${i}">
							<option selected disabled>Select ${type}...</option>
							${selectHTML}
						</select>
						<input type="text" id="training-${type}-other-${i}" placeholder="If other, specify" class="hidden">
						<input type="text" id="training-${type}-name-${i}" placeholder="${type} ${i + 1} Name">
					</div>
				`;

				setTimeout(() => {
					const selectElem = document.getElementById(`training-${type}-type-${i}`);
					const otherInput = document.getElementById(`training-${type}-other-${i}`);
					selectElem.onchange = () => {
						otherInput.classList.toggle('hidden', selectElem.value !== '❓ Other');
					};
				}, 0);
			}
		};

		incBtn.onclick = () => {
			input.value = +input.value + 1;
			generateDetails();
		};

		decBtn.onclick = () => {
			if (+input.value > 0) {
				input.value = +input.value - 1;
				generateDetails();
			}
		};
	};


	// Hide spouse/kids section if user is a child
	if (state.ageGroup === 'Child') {
		dom.hide(document.getElementById('training-spouse-section'));
		dom.hide(document.getElementById('training-kids-section'));
	}

	// Spouse selection and conditional input logic
	let spouseSelection = 'None';
	const spouseButtons = familySection.querySelectorAll('#training-spouse-section .form-button');
	spouseButtons.forEach(btn => btn.onclick = () => {
		spouseSelection = btn.dataset.spouse;
		spouseButtons.forEach(b => b.classList.remove('selected'));
		btn.classList.add('selected');

		const spouseNameSection = document.getElementById('training-spouse-name-section');
		const partnerTitle = document.getElementById('training-partner-title');
		dom.show(spouseNameSection);
		partnerTitle.classList.toggle('hidden', spouseSelection !== 'Partner');

		if (spouseSelection === 'None') {
			dom.hide(spouseNameSection);
		}
	});

	// Pre-fill spouse section if data exists in state.spouse
	if (state.spouse) {
		spouseSelection = state.spouse.type;
		spouseButtons.forEach(btn => {
			if (btn.dataset.spouse === state.spouse.type) {
				btn.classList.add('selected');
			}
		});
		const spouseNameInput = document.getElementById('training-spouse-name');
		if (spouseNameInput && state.spouse.name) {
			spouseNameInput.value = state.spouse.name;
		}
		const partnerTitleElem = document.getElementById('training-partner-title');
		if (partnerTitleElem && state.spouse.title) {
			partnerTitleElem.classList.remove('hidden');
			partnerTitleElem.value = state.spouse.title;
		}
		if (spouseSelection !== 'None') {
			dom.show(document.getElementById('training-spouse-name-section'));
		}
	}

	// Pre-fill kids, pets, and other family if state has data
	// Kids
	if (state.kids && state.kids.length > 0) {
		document.getElementById('training-kids-count').value = state.kids.length;
		const generateKidDetails = () => {
			const container = document.getElementById('training-kids-details');
			container.innerHTML = '';
			for (let i = 0; i < state.kids.length; i++) {
				const kid = state.kids[i];
				let selectHTML = ['👦 Boy', '👧 Girl']
					.map(o => `<option value="${o}" ${kid.gender === o ? 'selected' : ''}>${o}</option>`)
					.join('');
				container.innerHTML += `
					<div class="input-row">
						<select id="training-kid-type-${i}">
							<option selected disabled>Select kid...</option>
							${selectHTML}
						</select>
						<input type="text" id="training-kid-name-${i}" placeholder="Kid ${i + 1} Name" value="${kid.name}">
					</div>
				`;
			}
		};
		generateKidDetails();
	}

	// Pets
	if (state.pets && state.pets.length > 0) {
		document.getElementById('training-pets-count').value = state.pets.length;
		const generatePetDetails = () => {
			const container = document.getElementById('training-pets-details');
			container.innerHTML = '';
			for (let i = 0; i < state.pets.length; i++) {
				const pet = state.pets[i];
				let options = ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐦 Bird', '🦎 Reptile', '❓ Other'];
				let isOther = !options.includes(pet.type);
				let selectHTML = options
					.map(o => `<option value="${o}" ${(!isOther && pet.type === o) || (isOther && o === '❓ Other') ? 'selected' : ''}>${o}</option>`)
					.join('');
				container.innerHTML += `
					<div class="input-row">
						<select id="training-pet-type-${i}">
							<option selected disabled>Select pet...</option>
							${selectHTML}
						</select>
						<input type="text" id="training-pet-other-${i}" placeholder="If other, specify" class="${isOther ? '' : 'hidden'}" value="${isOther ? pet.type : ''}">
						<input type="text" id="training-pet-name-${i}" placeholder="Pet ${i + 1} Name" value="${pet.name}">
					</div>
				`;
			}
		};
		generatePetDetails();
	}

	// Other Family Members
	if (state.otherFamily && state.otherFamily.length > 0) {
		document.getElementById('training-others-count').value = state.otherFamily.length;
		const generateOtherDetails = () => {
			const container = document.getElementById('training-others-details');
			container.innerHTML = '';
			for (let i = 0; i < state.otherFamily.length; i++) {
				const relation = state.otherFamily[i];
				let options = ['👩 Mother', '👨 Father', '👩 Aunt', '👨 Uncle', '👴 Grandfather', '👵 Grandmother', '👦 Brother', '👧 Sister', '🧒 Cousin', '❓ Other'];
				let isOther = !options.includes(relation.relation);
				let selectHTML = options
					.map(o => `<option value="${o}" ${(!isOther && relation.relation === o) || (isOther && o === '❓ Other') ? 'selected' : ''}>${o}</option>`)
					.join('');
				container.innerHTML += `
					<div class="input-row">
						<select id="training-relation-type-${i}">
							<option selected disabled>Select relation...</option>
							${selectHTML}
						</select>
						<input type="text" id="training-relation-other-${i}" placeholder="If other, specify" class="${isOther ? '' : 'hidden'}" value="${isOther ? relation.relation : ''}">
						<input type="text" id="training-relation-name-${i}" placeholder="Relation ${i + 1} Name" value="${relation.name}">
					</div>
				`;
			}
		};
		generateOtherDetails();
	}	
	
	// Set-up the increment/decrement buttons for the kids, pets, and other family member sections
	setupCounter('training-kids-count', 'training-kids-details', 'kid', ['👦 Boy', '👧 Girl']);
	setupCounter('training-pets-count', 'training-pets-details', 'pet', ['🐶 Dog', '🐱 Cat', '🐟 Fish', '🐦 Bird', '🦎 Reptile', '❓ Other']);
	setupCounter('training-others-count', 'training-others-details', 'relation', ['👩 Mother', '👨 Father', '👩 Aunt', '👨 Uncle', '👴 Grandfather', '👵 Grandmother', '👦 Brother', '👧 Sister', '🧒 Cousin', '❓ Other']);

	document.getElementById('training-submit-family').onclick = () => {
		// Use correct element IDs for spouse name and count inputs
		const spouseName = document.getElementById('training-spouse-name')?.value.trim() || "";
		const partnerTitleElem = document.getElementById('training-partner-title');
		const partnerTitle = partnerTitleElem && !partnerTitleElem.classList.contains('hidden')
			? partnerTitleElem.value
			: "";

		// Always store spouse as an object
		state.spouse = {
			type: spouseSelection,
			name: spouseName,
			title: partnerTitle
		};

		// Gather kids, pets, and other family info into local arrays
		const kidsArr = [];
		const petsArr = [];
		const otherFamilyArr = [];

		const kidsCountElem = document.getElementById('training-kids-count');
		const petsCountElem = document.getElementById('training-pets-count');
		const othersCountElem = document.getElementById('training-others-count');

		const countMapping = {
			kids: kidsCountElem ? +kidsCountElem.value : 0,
			pets: petsCountElem ? +petsCountElem.value : 0,
			relation: othersCountElem ? +othersCountElem.value : 0
		};

		// Gather kid info
		for (let i = 0; i < countMapping.kids; i++) {
			const genderElem = document.getElementById(`training-kid-type-${i}`);
			const nameElem = document.getElementById(`training-kid-name-${i}`);
			if (genderElem && nameElem) {
				kidsArr.push({
					gender: genderElem.value,
					name: nameElem.value.trim()
				});
			}
		}
		state.kids = kidsArr;

		// Gather pet info
		for (let i = 0; i < countMapping.pets; i++) {
			const petTypeElem = document.getElementById(`training-pet-type-${i}`);
			const petNameElem = document.getElementById(`training-pet-name-${i}`);
			const petOtherElem = document.getElementById(`training-pet-other-${i}`);
			if (petTypeElem && petNameElem) {
				petsArr.push({
					type: petTypeElem.value === '❓ Other'
						? (petOtherElem?.value.trim() || 'Unknown')
						: petTypeElem.value,
					name: petNameElem.value.trim()
				});
			}
		}
		state.pets = petsArr;

		// Gather other family info
		for (let i = 0; i < countMapping.relation; i++) {
			const relationTypeElem = document.getElementById(`training-relation-type-${i}`);
			const relationNameElem = document.getElementById(`training-relation-name-${i}`);
			const relationOtherElem = document.getElementById(`training-relation-other-${i}`);
			if (relationTypeElem && relationNameElem) {
				otherFamilyArr.push({
					relation: relationTypeElem.value === '❓ Other'
						? (relationOtherElem?.value.trim() || 'Unknown')
						: relationTypeElem.value,
					name: relationNameElem.value.trim()
				});
			}
		}
		state.otherFamily = otherFamilyArr;
		
		console.log("Family profile saved:", {
			spouse: state.spouse,
			kids: state.kids,
			pets: state.pets,
			otherFamily: state.otherFamily
		});

		returnToMenu();
	};


	document.getElementById('training-cancel-family').onclick = () => {
		returnToMenu();
	};

	function returnToMenu() {
		dom.hide(familySection);
		dom.show(document.getElementById("training-start-section"));
	}
}
