# w24-aphasia
Hello future group working on this project!
The Google account we used has the username myaphasiateam@gmail.com. The password is Aphasia123987. You will probably want to change it afterwards.
This Google account will get you access to Firebase, Cohere (the AI), and Picovoice (STT API). All API keys are already in the repo, so you will probably want to create a system to hide them and not upload them to git.

Here is a list of tasks we would have tackled next:
- The backend.mjs file was utilized for the old speech-to-text, it can likely be removed but we kept it there just in case for some reason we needed to go back to previous versions.
- Personality questions and location info both need to be sent to the AI for both "Join a Conversation" and "Start a Conversation".
- Feedback needs to be incorporated with new promtps.
- A big feature desired for the app is to have "generative prompts": this means the first set of prompts is just topics about the conversation (however many you want), and then the user would select one and go into the second set of topics which are more specific to the original topic, after the user selects from there they are presented carrier phrases (ex. "I can't want to ...", "My favorite ...", "This weekend I ...") to help them say what they want.

Important Notes:
- We started our development using Expo Go to emulate the app - This can NOT be used anymore. Expo Go does not allow for the bringing in of custom react code (which our speech to text api is). Instead, you must use development builds and emulate the app on Android Studio and Xcode for ios. We learned this late and unfortunately were unable to get ios up and running using Xcode, so we focused entirely on Android. By the end of our project, we were using Android Studio to build and use their emulator for the app.
