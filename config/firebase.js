import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getDatabase } from 'firebase/database';


// Initialize Firebase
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
  

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)    
  });

export {app, db};

