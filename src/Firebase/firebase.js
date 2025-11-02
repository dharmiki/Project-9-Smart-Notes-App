// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfjpw7MIfLX4bSfcKJtoESZNShWcy9n7o",
  authDomain: "smart-notes-92035.firebaseapp.com",
  projectId: "smart-notes-92035",
  storageBucket: "smart-notes-92035.firebasestorage.app",
  messagingSenderId: "266390083564",
  appId: "1:266390083564:web:9a4f8a1cf4a341da62d2c9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);