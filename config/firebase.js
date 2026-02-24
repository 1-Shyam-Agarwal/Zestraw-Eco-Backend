// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAs4XBJUNeYNVtwII6ZX9WC-R3uX1O982g",
  authDomain: "zestraw-92456.firebaseapp.com",
  projectId: "zestraw-92456",
  storageBucket: "zestraw-92456.firebasestorage.app",
  messagingSenderId: "149003938925",
  appId: "1:149003938925:web:59d08d9de507a1561da364",
  measurementId: "G-WTEFNPT052"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);