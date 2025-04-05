# 🔄 User Flow: myAphasia Application

This document describes the complete high-level flow of the `myAphasia` web application from the perspective of a typical user. It is designed to assist future developers, designers, and maintainers in understanding how end-users interact with the system, from entry to output.

---

## ✨ Overview

`myAphasia` is a single-user web application designed to assist individuals with aphasia in generating language prompts personalized to their daily lives and conversational needs. The experience is linear and modular, guiding the user step-by-step with accessibility at the forefront.

### High-Level Flow:
1. **Log In (Demo Mode)**
2. **User Profile Setup (Training Module)**
3. **Live Speech Input (Listening Module)**
4. **Prompt Generation (Prompting Module)**

---

## ✔️ Step 1: Log In

### URL: `/pages/account.html`

- The user begins on the **Account page**.
- They enter a predefined demo username:
  - `harrypotter`
  - `ricksanchez`
- If valid, the system:
  - Displays a success message
  - Populates `state` with corresponding user profile info
  - Proceeds to the **Home screen** manually or via navigation

> ⚠️ Real authentication is not yet implemented — this is a temporary demo-only system for capstone demonstration purposes.

---

## 🎓 Step 2: Profile Setup (Training)

### URL: `/pages/training.html`

- User is presented with an **editable profile form**.
- The system saves each input into session-based `state`, including:
  - **Name**
  - **Gender**
  - **Age Group**
  - **Family Info** (spouse, kids, pets, other)
  - **Hobby** (with deep category/subcategory structure)
  - **Profession**

### Final Profile Generation:
- At the end of training, the app summarizes the data
- Sends it to the language model
- Returns a short paragraph summary stored in `state.cachedTrainingData`

> This data becomes the foundation for all future prompt generation.

---

## 🎤 Step 3: Listening

### URL: `/pages/listening.html`

- Uses the **Web Speech API** to transcribe speech in real-time.
- Displays **last three words** spoken using fade animations.
- When user clicks the mic again, recording stops:
  - Transcript is finalized
  - Last 512 characters of transcript stored in `state.cachedConversation`
  - UI transitions to prompting phase via redirect

### Features:
- Mobile and desktop compatible
- Uses bold visual feedback and accessibility-friendly font sizes
- Stores all transcription in memory — not saved long-term

---

## 🧠 Step 4: Prompting

### URL: `/pages/prompting.html`

- The user sees a **start screen** with their training + conversation data pre-filled.
- Upon clicking **Generate Prompts**:
  1. **Categories Phase**
     - System sends prompt to AI: returns 4 emoji-labeled topics
     - User clicks one to proceed
  2. **Subcategories Phase**
     - Refines the topic into 4 more specific topics
     - Playback available for each one
  3. **Final Prompts Phase**
     - System generates 4 sentence starters based on selected subcategory
     - Examples: "My favorite part was...", "This memory is..."

### Extra Features:
- **Regenerate** any step if needed (with exclusion logic)
- **Speech playback** for all selections
- **Strict formatting rules** for AI to ensure accessibility

> The goal is to surface intuitive, familiar, low-effort sentence templates for a person with expressive aphasia.

---

## ☑️ Future States (Not Yet Implemented)

- Account-based user login + persistent storage
- Progress dashboard or saved history of prompts
- Offline mobile version using on-device TTS/STT
- Hosted AI model for scaling beyond local use

---

## 📍 Summary Flow Diagram

```text
Account View
   └─➞ Training Module
         └─➞ Final Profile ➞ Listening View
                        └─➞ Prompting View
                                 ├─➞ Categories
                                 ├─➞ Subcategories
                                 └─➞ Final Prompts
```

The system supports full session continuity: everything a user inputs or says persists until the tab is closed.