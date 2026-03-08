// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // <-- THIS WAS MISSING

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJNgtSmkOW3BpVveGYY1MYhYx-wUdU6H0",
  authDomain: "ai-tutor-4c1ff.firebaseapp.com",
  projectId: "ai-tutor-4c1ff",
  storageBucket: "ai-tutor-4c1ff.appspot.com",
  messagingSenderId: "534995085341",
  appId: "1:534995085341:web:1c857a7caa53fb69697ef4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Export for use in other files
export { app, auth, db };