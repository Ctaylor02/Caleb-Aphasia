import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { auth } from "./firebaseInit.js";



const provider = new GoogleAuthProvider();

export async function loginPopupInit(){
    // Import the functions you need from the SDKs you need

    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
    var auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    document.getElementById('google-login-button').addEventListener('click', async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        console.log('Logged in as:', result.user.displayName);
        window.location.href = '/pages/home.html';
    } catch (error) {
        console.error('Popup sign-in failed:', error);
        window.location.href = "../../pages/home.html";
    }
    });
    await setPersistence(auth, browserLocalPersistence);
    
}

export async function requireAuth() {
  document.body.style.display = "none";

  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "../../pages/account.html";
    } else {
      document.body.style.display = "block";
    }
  });
}
