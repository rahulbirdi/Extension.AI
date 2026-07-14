// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-Syk25SBEme0W2_nE0EnjGDdMHrXiFTk",
  authDomain: "extension-b2d6f.firebaseapp.com",
  projectId: "extension-b2d6f",
  storageBucket: "extension-b2d6f.firebasestorage.app",
  messagingSenderId: "646247644482",
  appId: "1:646247644482:web:44837361f9e6c874d29cdb",
  measurementId: "G-HKGEGT1WE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, googleProvider };
