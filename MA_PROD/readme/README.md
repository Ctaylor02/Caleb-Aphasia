# myAphasia

**myAphasia** is a web-based communication aid designed to help people with aphasia navigate conversation using AI-assisted prompts, simplified UI, and multimodal support (text, visuals, audio).

---

## 🧩 Features

- **Modular 3-part flow:**
  - 🔁 Training Module: User enters name, family, age, etc.
  - 🎤 Listening Module: Captures speech-to-text via browser mic.
  - 💬 Prompting Module: User selects topics → AI generates simple prompts.
- **AI Integration**: Powered by [Ollama](https://ollama.com) and the `phi4` model (via local proxy).
- **Accessibility-first**: WCAG AAA color contrast, large touch targets, simple language.
- **No backend** required (except for the proxy) — pure HTML/CSS/JS frontend.

---

## 🚀 Setup Instructions (Local)

### 1. Prerequisites
- [Node.js](https://nodejs.org/)
- [Ollama](https://ollama.com)

### 2. Start the Language Model
```bash
ollama run phi4
```

### 3. Start the Proxy Server (to handle CORS)
```bash
mkdir proxy-server && cd proxy-server
# Add server.js from ref/proxy-server/server.js
npm init -y
npm install express cors node-fetch
node server.js
```

> 🔁 Make sure `API_URL` in `js/api/languageModelAPI.js` points to:  
> `http://localhost:3001/api/generate`

### 4. Start the Frontend
```bash
npm install -g http-server
http-server -p 8080
```

Then open your browser to: [http://localhost:8080](http://localhost:8080)

---

## 📁 Project Structure
```
my-aphasia/
├── index.html                      # Global redirect to /pages/home.html
├── pages/                          # Home, training, listening, prompting, account
├── js/                             # Modular JS logic for each view
├── css/                            # Modular, theme-aware CSS components
├── assets/images/                 # Logos, favicons, loading animations
├── lib/manifest.json               # PWA support
└── proxy-server/server.js          # (optional) local server to proxy model requests
```

---

## ⚙️ Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **AI Model**: `phi4` via Ollama
- **Speech-to-Text**: Web Speech API
- **Local Dev Server**: [http-server](https://www.npmjs.com/package/http-server)
- **Proxy**: Node + Express (handles model requests + CORS)

---

## 🧭 Next Steps

These are **planned for future implementation**:

- [ ] User authentication and session storage
- [ ] Database (e.g. SQLite/PostgreSQL) to store user profiles + history
- [ ] Continuous learning from user corrections
- [ ] Integration with EHR or telehealth platforms
- [ ] Rework the API to eliminate unnecessary AI prompting to allow better scalability
- [ ] Get a better AI model that doesn't require so much wrangling

See [`PLANNING.md`](./PLANNING.md) for more.

---

## 👋 A Note to Future Developers

This was a capstone project, deployed briefly at [myaphasia.com](http://myaphasia.com).  
The goal was **accessibility**, **speed**, and **clarity** — the code is modular and ready to grow.  
Good luck!
