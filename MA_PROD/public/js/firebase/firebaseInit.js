import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyCKkNKRkBF-G0CaHvkpM85SZru3IpowUv4",
    authDomain: "aphasiaapp-78c08.firebaseapp.com",
    databaseURL: "https://aphasiaapp-78c08-default-rtdb.firebaseio.com",
    projectId: "aphasiaapp-78c08",
    storageBucket: "aphasiaapp-78c08.firebasestorage.app",
    messagingSenderId: "1093294571094",
    appId: "1:1093294571094:web:711509f0fcae5288f105f7",
    measurementId: "G-W0MFEF46K0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { db }
export { app }
export { auth }