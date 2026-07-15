// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCb1G1qNGrL0KONY9n0HP2eox-ul_2B4JI",
  authDomain: "aiextensiongenerate.firebaseapp.com",
  projectId: "aiextensiongenerate",
  storageBucket: "aiextensiongenerate.firebasestorage.app",
  messagingSenderId: "979265708468",
  appId: "1:979265708468:web:407dc0e0d35ceb603f92e1",
  measurementId: "G-B0Q1HR3KP9",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Analytics only in the browser (not in Node/SSR)
export const analytics: Analytics | null =
  typeof window !== "undefined" ? getAnalytics(app) : null;