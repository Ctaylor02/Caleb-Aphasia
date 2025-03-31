📐 NAMING CONVENTIONS

Throughout your codebase, you've maintained consistent and intuitive naming practices. Here's a breakdown of the conventions used:

✅ Functions
- Naming Style: camelCase
- Prefix verbs: Functions are typically prefixed with action-oriented verbs like create, show, hide, setup, finalize, format, etc.
- Descriptive and contextual: Functions are clearly named based on their role (e.g. createHobbyView, finalProfileView, callAPI).

✅ Variables
- Naming Style: camelCase
- Booleans: Usually prefixed with is or has (e.g. isMobile, hasSpouse)
- State and DOM references: Named after their conceptual meaning or DOM element ID (trainingData, hobbySection, submitOtherProfession)
- Counters and loops: Standard practice with i, count, detailsId, etc.

✅ Files
- Naming Style: kebab-case for file names
- Directory Structure: Modular, organized by feature/form (e.g., prompting, training)
- Suffixes:
    - View.js: Files responsible for rendering or controlling sections of the UI
    - utils.js: Utility/helper functions
    - Files with state or API logic are placed in /utils or /api

✅ Forms and Views
- Each form phase has its own view file (e.g., nameView.js, genderView.js, professionView.js)
- Form elements and section containers are referenced by consistent IDs (name-input, hobby-section, family-next)


📁 FILE MAP WITH DESCRIPTIONS

Path                                              | Description
--------------------------------------------------|---------------------------------------------------------------
js/api/languageModelAPI.js                        | Handles communication with the backend language model via fetch requests. Includes abort handling and animation toggling.
js/forms/home/views/homeView.js                   | Initializes the home screen and binds buttons to different module pages.
js/forms/prompting/views/promptingView.js         | Controls the prompting module's flow. Manages state saving and transitions between UI phases.
js/forms/prompting/views/categoriesView.js        | Fetches and displays AI-generated categories. Includes back and regenerate logic.
js/forms/prompting/views/subcategoriesView.js     | Handles subcategory generation and display logic, with playback and regenerate support.
js/forms/prompting/views/finalPromptsView.js      | Builds final sentence prompts based on selected subcategory. Handles voice playback and caching.
js/forms/prompting/utils/backButton.js            | Adds click behavior to back buttons.
js/forms/prompting/utils/regenerateButton.js      | Adds click behavior to regenerate buttons.
js/forms/prompting/utils/dom.js                   | Contains utility functions to toggle visibility between prompting phases.
js/forms/training/views/trainingView.js           | Entry point for the training module. Handles the transition into the name view.
js/forms/training/views/nameView.js               | Manages name input and transition to gender selection.
js/forms/training/views/genderView.js             | Renders gender options and saves selection.
js/forms/training/views/ageGroupView.js           | Displays age group options and handles selection.
js/forms/training/views/familyView.js             | Complex logic for entering family info including spouse, kids, pets, and others.
js/forms/training/views/hobbyView.js              | Shows hobby options and transitions to profession selection.
js/forms/training/views/professionView.js         | Final training step to capture profession. Leads to profile summary.
js/forms/training/views/finalProfileView.js       | Summarizes the user’s selections and converts them into a paragraph via API.
js/utils/loading.js                               | Utility for showing/hiding loading animations (video or gif).
js/utils/state.js                                 | Central global state manager using sessionStorage for all major variables.
