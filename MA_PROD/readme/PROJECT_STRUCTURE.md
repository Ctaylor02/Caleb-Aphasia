
# 📁 Project File Structure – myAphasia

This document outlines the full folder and file layout of the myAphasia web application.

---

## Root Directory

```
my-aphasia/
├── index.html                      # Global entry point (redirects to /pages/home.html)
├── README.md                       # Project setup and overview
├── PLANNING.md                     # Requirements, architecture, roadmap
├── OPERATING_AND_MONETIZATION.md  # Hosting cost analysis and monetization strategy
│
├── assets/
│   └── images/
│       ├── apple-touch-icon.png
│       ├── favicon.ico
│       ├── icon-192x192.png
│       ├── icon-512x512.png
│       ├── loading.gif
│       ├── loading.webm
│       ├── logo-dark.png
│       └── logo-light.png
│
├── css/
│   ├── style.css                   # Entry point CSS (imports components)
│   └── components/
│       ├── animation.css
│       ├── button.css
│       ├── color.css
│       ├── layout.css
│       ├── text.css
│
├── js/
│   ├── index.js                    # Entry point that initializes API + UI
│   │
│   ├── api/
│   │   └── languageModelAPI.js     # Handles AI API calls + loading animation
│   │
│   ├── utils/
│   │   ├── dom.js                  # Global show/hide/enable helpers
│   │   ├── loading.js              # Spinner injection/removal
│   │   └── state.js                # Global session state store
│   │
│   ├── forms/
│       ├── account/
│       │   └── views/
│       │       └── accountView.js  # Hardcoded login & training data injection
│       │
│       ├── home/
│       │   └── views/
│       │       └── homeView.js     # Handles main nav and init prompt
│       │
│       ├── listening/
│       │   └── views/
│       │       └── listeningView.js # Mic capture + transcript display
│       │
│       ├── prompting/
│       │   ├── utils/
│       │   │   └── dom.js          # Prompting-specific view toggles
│       │   └── views/
│       │       ├── promptingView.js
│       │       ├── categoriesView.js
│       │       ├── subcategoriesView.js
│       │       └── finalPromptsView.js
│       │
│       └── training/
│           └── views/
│               └── trainingView.js # Handles all profile setup screens
│
├── pages/
│   ├── home.html
│   ├── account.html
│   ├── listening.html
│   ├── prompting.html
│   └── training.html
│
├── lib/
│   └── manifest.json               # PWA config (icon metadata)
│
└── proxy-server/
    └── server.js (not included)    # CORS proxy for local model API
```

---

## Notes

- `state.js` tracks session-wide user info (e.g., profile, convo, category selections)
- All prompting phases are modular (start → category → subcategory → prompt)
- CSS is fully theme-aware (light/dark) via `color.css` vars
