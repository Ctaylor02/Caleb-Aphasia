
# 🧠 myAphasia Android App

**myAphasia** is a communication aid designed to support individuals with aphasia. The app combines speech-to-text transcription, web-based tools, and AI-generated conversation prompts to help users express themselves more effectively.

---

## 📱 Features

- 🎤 **Speech-to-Text Recording**  
  Converts live speech into readable text using Picovoice's Cheetah SDK.
  
- 🧾 **Transcript Viewer**  
  Review transcribed speech, with options to re-record or generate prompts.

- 🤖 **Prompt Generator**  
  Navigate through categories, subcategories, and prompts to assist communication.

- 🌐 **WebView Integration**  
  Access the [myAphasia.com](https://myaphasia.com) web application directly from the app.

- 🌓 **Light & Dark Mode**  
  Toggle themes with a simple switch on every screen.

---

## 🛠️ Tech Stack

| Layer         | Technology                            |
|---------------|----------------------------------------|
| UI            | Jetpack Compose                        |
| Architecture  | MVVM (ViewModel, LiveData/StateFlow)   |
| Speech        | Picovoice Cheetah SDK                  |
| Web           | Android WebView                        |
| Language      | Kotlin                                 |
| Min SDK       | API 30+                                |

---

## 🚀 Getting Started

### 📋 Prerequisites

- Android Studio **Giraffe** or later
- Android Emulator or physical device (API 30+)
- Internet access (for WebView)
- Microphone permissions

### 🔧 Setup Instructions

1. **Clone the Repository**

   ```bash
   git clone https://github.com/gvsucis/w25-ai-app-aphasia
   cd w25-ai-app-aphasia
   ```

2. **Open in Android Studio**

   Go to `File > Open`, then select the ANDROID_PROD directory.

3. **Sync Gradle**

   Gradle should sync automatically. If not, click **"Sync Now"** at the top of Android Studio.

4. **Set Speech Recognition Access Key**

   In `SpeechViewModel.kt`, replace the access key:

   ```kotlin
   private val ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"
   ```

   Get your free Picovoice key from [console.picovoice.ai](https://console.picovoice.ai/).

5. **Run the App**

   Click ▶ **Run** or use `Shift + F10` to build and launch the app.

---

## 📂 Project Structure

```
myaphasia-app/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   ├── ui/
│   │   │   │   │   ├── screens/         # All Compose screens
│   │   │   │   │   └── theme/           # ThemeViewModel + color setup
│   │   │   │   ├── speech/              # SpeechViewModel + Cheetah logic
│   │   │   │   ├── training/            # TrainingViewModel + question data
│   │   │   │   └── MainActivity.kt      # Navigation host
│   │   │   └── assets/
│   │   │       └── cheetah_params.pv    # Cheetah model file
└── README.md
```

---

## 🔮 Future Improvements

- ✅ Text-to-Speech playback for prompts
- 💾 Save transcripts and user history
- 🔐 Firebase integration for secure profiles
- 🧠 AI-powered dynamic prompt generation
- 📤 Export transcripts as text/PDF

---

## 👥 Contributors

- **Torian Hemphill**
- **Lydia Castilhos**
- **Sam Petrarca**

---

## 📃 License

This project is for educational purposes and not currently licensed for commercial use.  
Contact the team for usage inquiries.

---

## 🌐 Related Links

- [Picovoice Cheetah](https://picovoice.ai/platform/cheetah/)
- [myAphasia.com](https://myaphasia.com)
```
