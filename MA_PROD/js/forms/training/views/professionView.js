/**
 * File: js/forms/training/views/professionView.js
 * Description: Displays a list of profession options, handles selection or custom input,
 *              and transitions to the final profile summary step.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Import shared state object to store the selected profession
import state from '../../../utils/state.js';

// Import the function that generates and displays the final profile
import { finalProfileView } from './finalProfileView.js';

// Import DOM utility functions for showing/hiding sections
import * as dom from '../utils/dom.js';

/**
 * Renders the profession selection interface, handles user interaction
 * for both predefined and custom professions, updates global state,
 * and moves to the final profile step.
 * 
 * @returns {void}
 */
export function createProfessionView() {
	const professionSection = document.getElementById("profession-section");

	// Render all predefined profession options and a hidden custom input section
	professionSection.innerHTML = `
		<h2>Profession?</h2>
		<div class="button-row">
			<button data-profession="Accountant" class="category-button">📒 Accountant</button>
			<button data-profession="Architect" class="category-button">🏛️ Architect</button>
			<button data-profession="Artist" class="category-button">🎨 Artist</button>
			<button data-profession="Barista" class="category-button">☕ Barista</button>
			<button data-profession="Carpenter" class="category-button">🪚 Carpenter</button>
			<button data-profession="Chef" class="category-button">👨‍🍳 Chef</button>
			<button data-profession="Construction Worker" class="category-button">🏗️ Construction Worker</button>
			<button data-profession="Customer Service" class="category-button">🎧 Customer Service</button>
			<button data-profession="Dentist" class="category-button">🦷 Dentist</button>
			<button data-profession="Doctor" class="category-button">👨‍⚕️ Doctor</button>
			<button data-profession="Driver" class="category-button">🚗 Driver</button>
			<button data-profession="Electrician" class="category-button">💡 Electrician</button>
			<button data-profession="Engineer" class="category-button">👩‍💻 Engineer</button>
			<button data-profession="Farmer" class="category-button">🚜 Farmer</button>
			<button data-profession="Firefighter" class="category-button">👨‍🚒 Firefighter</button>
			<button data-profession="Flight Attendant" class="category-button">✈️ Flight Attendant</button>
			<button data-profession="Journalist" class="category-button">📰 Journalist</button>
			<button data-profession="Lawyer" class="category-button">⚖️ Lawyer</button>
			<button data-profession="Librarian" class="category-button">📚 Librarian</button>
			<button data-profession="Mechanic" class="category-button">🔧 Mechanic</button>
			<button data-profession="Musician" class="category-button">🎵 Musician</button>
			<button data-profession="Nurse" class="category-button">🧑‍⚕️ Nurse</button>
			<button data-profession="Pharmacist" class="category-button">💊 Pharmacist</button>
			<button data-profession="Photographer" class="category-button">📸 Photographer</button>
			<button data-profession="Pilot" class="category-button">👨‍✈️ Pilot</button>
			<button data-profession="Plumber" class="category-button">🚰 Plumber</button>
			<button data-profession="Police Officer" class="category-button">👮 Police Officer</button>
			<button data-profession="Professor" class="category-button">🎓 Professor</button>
			<button data-profession="Real Estate Agent" class="category-button">🏠 Real Estate Agent</button>
			<button data-profession="Receptionist" class="category-button">📞 Receptionist</button>
			<button data-profession="Retired" class="category-button">🧓 Retired</button>
			<button data-profession="Salesperson" class="category-button">💼 Salesperson</button>
			<button data-profession="Scientist" class="category-button">🔬 Scientist</button>
			<button data-profession="Social Worker" class="category-button">🤝 Social Worker</button>
			<button data-profession="Software Developer" class="category-button">💻 Software Developer</button>
			<button data-profession="Student" class="category-button">📖 Student</button>
			<button data-profession="Teacher" class="category-button">👩‍🏫 Teacher</button>
			<button data-profession="Therapist" class="category-button">🗣️ Therapist</button>
			<button data-profession="Veterinarian" class="category-button">🐾 Veterinarian</button>
			<button data-profession="Waiter/Waitress" class="category-button">🍽️ Waiter/Waitress</button>
			<button data-profession="Writer" class="category-button">✍️ Writer</button>
			<button data-profession="Other" class="category-button">❓ Other</button>
		</div>
		<div id="other-profession-section" class="hidden">
			<input type="text" id="other-profession-input" placeholder="Enter your profession">
			<button id="submit-other-profession" class="menu-button">Next</button>
		</div>
	`;

	dom.show(professionSection);

	const otherProfessionSection = document.getElementById("other-profession-section");
	const otherProfessionInput = document.getElementById("other-profession-input");
	const submitOtherProfession = document.getElementById("submit-other-profession");

	// Handles clicks on profession buttons (including "Other")
	professionSection.onclick = e => {
		if (e.target.matches("button[data-profession]")) {
			const selectedProfession = e.target.dataset.profession;

			if (selectedProfession === "Other") {
				// Reveal input field if user selects "Other"
				dom.show(otherProfessionSection);
			} else {
				// Save selected profession and proceed
				state.profession = selectedProfession;
				console.log("Profession selected:", state.profession);

				dom.hide(professionSection);
				finalProfileView();
			}
		}
	};

	// Handles submission of custom profession input
	submitOtherProfession.onclick = () => {
		const customProfession = otherProfessionInput.value.trim();

		// If user leaves input blank, fallback to label "Other"
		state.profession = customProfession || "Other";

		console.log("Custom profession entered:", state.profession);

		dom.hide(professionSection);
		finalProfileView();
	};
}
