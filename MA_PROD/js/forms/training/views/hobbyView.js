/**
 * File: js/forms/training/views/hobbyView.js
 * Description: Displays a multi‐level list of hobby options. The flow is:
 *              1. Top‑level category selection (four fixed + custom)
 *              2. Sub‑category selection (four per top‑level; if not available,
 *                 a custom option is provided)
 *              3. Final choice selection (four choices per sub‑category + custom)
 *              Custom inputs at any level allow the user to enter their own value.
 *              Once a final hobby is chosen, state.hobby is set as a string and the view advances.
 * Author: Samuel Petrarca (adjusted by your team)
 * Date: 03/31/2025
 */

// Import shared state object to store the selected hobby as a string.
import state from '../../../utils/state.js';

// Import next view logic (profession selection)
import { createProfessionView } from './professionView.js';

// Import DOM utilities for show/hide operations
import * as dom from '../utils/dom.js';

/**
 * Renders the hobby selection interface as a multi‑step process:
 * Top‑level category → Sub‑category → Final choice.
 *
 * @returns {void}
 */
export function createHobbyView() {
  const hobbySection = document.getElementById("hobby-section");

  // Create a local object to hold the multi-step selections.
  let hobbySelection = {};

  // Data structure for hobby categories, sub‐categories, and final choices.
  const hobbyData = {
    "Creative / Artistic": {
      subCategories: {
        "Visual Arts": ["Art & Crafts", "Painting/Drawing", "Photography", "Graphic Design"],
        "Writing & Language": ["Writing", "Reading", "Learning Languages", "History"],
        "Music & Performance": ["Music", "Public Speaking", "Dancing", "Theater"],
        "Handwork": ["Knitting/Sewing", "Cooking/Baking", "DIY Projects", "Woodworking"]
      }
    },
    "Physical / Active": {
      subCategories: {
        "Outdoor Activities": ["Hiking", "Gardening", "Fishing", "Camping"],
        "Fitness & Sports": ["Yoga & Meditation", "Swimming", "Golf", "Team Sports"],
        "Movement & Dance": ["Dancing", "Martial Arts", "Gym Workouts", "Rock Climbing"]
      }
    },
    "Entertainment / Play": {
      subCategories: {
        "Games": ["Board Games", "Video Games", "Card Games", "Tabletop RPGs"],
        "Media": ["Movies & TV", "Podcasts", "Stand-Up Comedy", "Anime"],
        "Tech & Gadgets": ["Technology & Gadgets", "Smart Home Hacking", "Drones", "Virtual Reality"],
        "Leisure": ["Shopping", "Traveling", "Amusement Parks", "Food Tasting"]
      }
    },
    "Relaxing / Mindful": {
      subCategories: {
        "Solo Chill": ["Reading", "Journaling", "Yoga & Meditation", "Puzzles"],
        "With Pets": ["Pet Training", "Pet Photography", "Playing with Pets", "Animal Rescue"],
        "Helping Others": ["Volunteering", "Community Gardening", "Tutoring", "Fundraising"],
        "Learning": ["History", "Skill Building", "Documentaries", "Online Courses"]
      }
    }
  };

  // Mapping for sub‑category emojis.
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

  // Begin by rendering top‑level categories.
  renderTopLevel();

  /**
   * Render the top‑level category selection.
   */
  function renderTopLevel() {
    // Reset our local hobbySelection.
    hobbySelection = {};

    hobbySection.innerHTML = `
      <h2>Select a Hobby Category</h2>
      <div class="button-row" id="top-level-buttons">
        <button data-category="Creative / Artistic" class="category-button">🎨 Creative / Artistic</button>
        <button data-category="Physical / Active" class="category-button">🏃 Physical / Active</button>
        <button data-category="Entertainment / Play" class="category-button">🎮 Entertainment / Play</button>
        <button data-category="Relaxing / Mindful" class="category-button">🧘 Relaxing / Mindful</button>
        <button data-category="Custom" class="category-button">🛠️ Custom</button>
      </div>
      <div id="custom-input-section" class="hidden">
        <input type="text" id="custom-input" placeholder="Enter your custom category">
        <button id="submit-custom-input" class="menu-button">Next</button>
      </div>
    `;

    dom.show(hobbySection);

    const topButtons = document.getElementById("top-level-buttons");
    const customSection = document.getElementById("custom-input-section");

    topButtons.onclick = e => {
      if (e.target.matches("button[data-category]")) {
        const category = e.target.dataset.category;
        if (category === "Custom") {
          // Show custom input for a custom top‑level category.
          dom.show(customSection);
        } else {
          // Save the selected top‑level category and proceed to sub‑categories.
          hobbySelection.category = category;
          renderSubCategories(category);
        }
      }
    };

    const submitCustom = document.getElementById("submit-custom-input");
    submitCustom.onclick = () => {
      const customInput = document.getElementById("custom-input").value.trim();
      hobbySelection.category = customInput || "Custom";
      console.log("Custom top‑level category:", hobbySelection.category);
      // If the user enters a custom top‑level category, we skip sub‑category selection.
      state.hobby = hobbySelection.category; // Store as a string.
      dom.hide(hobbySection);
      createProfessionView();
    };
  }

  /**
   * Render sub‑categories for the selected top‑level category.
   *
   * @param {string} category - The selected top‑level category.
   */
  function renderSubCategories(category) {
    // Retrieve sub‑categories for this category.
    const subCategories = hobbyData[category]?.subCategories || {};
    // Use the keys from the data; add "Custom" as an extra option.
    const subCategoryKeys = [...Object.keys(subCategories), "Custom"];

    hobbySection.innerHTML = `
      <h2>Select a Sub‑Category in ${category}</h2>
      <div class="button-row" id="sub-category-buttons">
        ${subCategoryKeys
          .map(sub => `<button data-subcategory="${sub}" class="category-button">${subCategoryEmojis[sub] || ""} ${sub}</button>`)
          .join('')}
      </div>
      <div id="custom-input-section" class="hidden">
        <input type="text" id="custom-input" placeholder="Enter your custom sub‑category">
        <button id="submit-custom-input" class="menu-button">Next</button>
      </div>
    `;

    const subButtons = document.getElementById("sub-category-buttons");
    const customSection = document.getElementById("custom-input-section");

    subButtons.onclick = e => {
      if (e.target.matches("button[data-subcategory]")) {
        const subCategory = e.target.dataset.subcategory;
        if (subCategory === "Custom") {
          // Show custom input for sub‑category.
          dom.show(customSection);
        } else {
          // Save the chosen sub‑category and render final choices.
          hobbySelection.subCategory = subCategory;
          renderFinalChoices(category, subCategory);
        }
      }
    };

    const submitCustom = document.getElementById("submit-custom-input");
    submitCustom.onclick = () => {
      const customInput = document.getElementById("custom-input").value.trim();
      hobbySelection.subCategory = customInput || "Custom";
      console.log("Custom sub‑category entered:", hobbySelection.subCategory);
      renderFinalChoices(category, hobbySelection.subCategory);
    };
  }

  /**
   * Render final choices for the selected sub‑category.
   *
   * @param {string} category - The top‑level category.
   * @param {string} subCategory - The chosen sub‑category.
   */
  function renderFinalChoices(category, subCategory) {
    // Look up final choices from the data structure. If the sub‑category was custom,
    // there will be no predefined choices.
    let choices = hobbyData[category]?.subCategories[subCategory] || [];
    // Always add a custom option.
    choices = [...choices, "Custom"];

    hobbySection.innerHTML = `
      <h2>Select a Hobby in ${subCategory}</h2>
      <div class="button-row" id="final-choice-buttons">
        ${choices
          .map(choice => `<button data-choice="${choice}" class="category-button">${finalChoiceEmojis[choice] || ""} ${choice}</button>`)
          .join('')}
      </div>
      <div id="custom-input-section" class="hidden">
        <input type="text" id="custom-input" placeholder="Enter your custom hobby">
        <button id="submit-custom-input" class="menu-button">Finish</button>
      </div>
    `;

    const choiceButtons = document.getElementById("final-choice-buttons");
    const customSection = document.getElementById("custom-input-section");

    choiceButtons.onclick = e => {
      if (e.target.matches("button[data-choice]")) {
        const choice = e.target.dataset.choice;
        if (choice === "Custom") {
          // Show custom input for the final hobby choice.
          dom.show(customSection);
        } else {
          // Save the final hobby selection in our local object.
          hobbySelection.finalChoice = choice;
          console.log("Hobby selected:", hobbySelection);
          // Convert the local object to a string and store it in state.hobby.
          state.hobby = `${hobbySelection.category} > ${hobbySelection.subCategory} > ${hobbySelection.finalChoice}`;
          dom.hide(hobbySection);
          createProfessionView();
        }
      }
    };

    const submitCustom = document.getElementById("submit-custom-input");
    submitCustom.onclick = () => {
      const customInput = document.getElementById("custom-input").value.trim();
      hobbySelection.finalChoice = customInput || "Custom";
      console.log("Custom final hobby entered:", hobbySelection);
      state.hobby = `${hobbySelection.category} > ${hobbySelection.subCategory} > ${hobbySelection.finalChoice}`;
      dom.hide(hobbySection);
      createProfessionView();
    };
  }
}
