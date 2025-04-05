# Project Planning – myAphasia

---

## 🎯 Purpose

Help people with aphasia (language impairment) engage in natural conversation using simplified AI-generated prompts and patient-specific context.

---

## 📋 Requirements

### ✅ MVP Goals
- Fully offline-compatible UI
- Local AI processing (no external API)
- Modular JS structure (Training / Listening / Prompting)
- <10s prompt response time from Ollama/phi4

### 🎯 Feature Modules
1. **Training Module**  
   Collect user data (name, age group, family, hobby, profession) with icons and audio support.

2. **Listening Module**  
   Record user speech and show last 3 words in real-time.

3. **Prompting Module**  
   Flow:
   - Enter training context
   - Paste conversation so far (optional)
   - Choose category → subcategory → receive 4 tailored prompts

---

## 🧪 User Personas

**Primary user:**  
Aphasia patients — may struggle with:
- Complex navigation
- Long-form reading
- Rapid changes in UI

**Design Implications:**
- Mobile-first, large buttons
- Emoji support
- Persistent back buttons
- WCAG AAA contrast

---

## 🛠️ Tech Stack

| Layer         | Tool               |
|---------------|--------------------|
| Frontend      | HTML / CSS / JS    |
| AI Model      | `phi4` via Ollama  |
| Speech Input  | Web Speech API     |
| Local Dev     | `http-server`      |
| Proxy         | Express + CORS     |

---

## 🧩 Future Features (not implemented)

- Real user accounts and profile persistence
- Local/remote SQL database
- Model fine-tuning
- Shared prompts across users
- Telehealth-ready integration

---

## 🔄 Versioning & Contributions

Use Git to track:
- New modules (`js/forms/...`)
- Style refactors (CSS component imports)
- Refined prompt formats (in subcategories/categories views)
