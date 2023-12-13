// Import the functions you need from the SDKs you need
//import * as firebase from "firebase"
//import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCN8oRN1hMW5ExFLXzelYJLHllkjBGOK5w",
  authDomain: "aphasia-schema.firebaseapp.com",
  databaseURL: "https://aphasia-schema-default-rtdb.firebaseio.com",
  projectId: "aphasia-schema",
  storageBucket: "aphasia-schema.appspot.com",
  messagingSenderId: "957985126019",
  appId: "1:957985126019:web:a4020c998975a79854cdb6",
  measurementId: "G-TN3LZ28KC0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default app;