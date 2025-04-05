# 🧠 myAphasia Developer Handoff

This document provides everything a future developer needs to understand, modify, and extend the `myAphasia` app. It covers naming patterns, structure, module purpose, and architectural notes.

---

## 📊 NAMING CONVENTIONS

### ✅ Functions
- **Style**: `camelCase`
- **Prefixing**: Uses descriptive verbs like `create`, `show`, `finalize`, `call`, `format`, etc.
- **Role clarity**: Names match their UX function (e.g., `createFinalPrompts`, `finalProfileView`).

### ✅ Variables
- **Style**: `camelCase`
- **Booleans**: Prefixed with `is` / `has` where applicable (e.g., `isRecording`)
- **State/DOM Refs**: Named semantically (e.g., `hobbySection`, `submitProfileButton`)
- **Looping/counters**: Conventional short vars (`i`, `count`, etc.) used where scoped.

### ✅ Files
- **Style**: `kebab-case.js`
- **Structure**: Feature-based folders (e.g., `training`, `prompting`)
- **Suffixes**:
  - `View.js`: Renders or controls UI for a specific phase or form
  - `utils.js`: Shared utilities across modules
  - API/state logic: Located in `/api` or `/utils`

### ✅ DOM IDs and Sections
- **Consistency**: DOM IDs are snake-case and scoped by feature (`training-name-input`, `prompting-start-section`)
- **Phase Containers**: Views show/hide discrete sections using utility functions.

---

## 📁 FILE STRUCTURE MAP

```
.
├── index.js
├── api
│   └── languageModelAPI.js           # Sends prompts to local language model server
├── utils
│   ├── dom.js                        # Global DOM utilities (show/hide/enable/disable)
│   ├── loading.js                    # Spinner/video-based loading animations
│   └── state.js                      # sessionStorage-backed global state object
└── forms
    ├── home
    │   └── views
    │       └── homeView.js           # Entry view, tests API connection on load
    ├── prompting
    │   ├── utils
    │   │   └── dom.js                # Extended view toggling for prompting phases
    │   └── views
    │       ├── promptingView.js      # Main controller for the prompting UI
    │       ├── categoriesView.js     # Calls API for categories, shows playback buttons
    │       ├── subcategoriesView.js  # Same for subcategories
    │       └── finalPromptsView.js   # Shows final aphasia-friendly sentence starters
    ├── training
    │   ├── utils
    │   │   └── dom.js                # Transition logic between training view steps
    │   └── views
    │       ├── trainingView.js       # Entry point: menu with navigation to sub-views
    │       ├── nameView.js
    │       ├── genderView.js
    │       ├── ageGroupView.js
    │       ├── familyView.js         # Handles spouse, kids, pets, other family members
    │       ├── hobbyView.js          # Deeply nested category/subcategory/hobby logic
    │       ├── professionView.js
    │       └── finalProfileView.js   # Summarizes user data and formats with API
    └── account
        └── views
            └── accountView.js        # Hardcoded demo login for 2 characters
```

---

## 🧳 ARCHITECTURAL NOTES

- **Modules** are grouped by user task (e.g., "prompting", "training") rather than function type.
- **State** is persisted across reloads using sessionStorage with clean JS getters/setters via `state.js`
- **Each prompting step** is intentionally isolated so each phase can be regenerated independently
- **API strategy**: All AI prompting routes through `languageModelAPI.js`, allowing easy future switch to hosted model
- **Voice interaction**: Playback is enabled for every text interaction (categories, subcategories, prompts)

---

## ✨ CONTRIBUTION TIPS

- Use `prompting/utils/dom.js` for prompting-related transitions
- Use `training/utils/dom.js` for training transitions
- Always keep prompt format rules strict — the UI **relies** on them
- Keep prompts emoji-friendly, bulletless, single-line formatted
- Avoid putting any logic inside HTML — everything is JS-controlled

---

## 🔗 NEXT STEPS FOR FUTURE DEV

- Add real user registration/authentication
- Add database support for saving user profiles
- Consider migrating to hosted AI model (OpenAI API, Replicate, or self-hosted llama.cpp)
- Optimize for mobile: TTS rate, loading screen, touch targets
- Modularize familyView.js & hobbyView.js (they're the most complex)

