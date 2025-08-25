// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcoLgyZ9_fIrDaXxfFSMNC8xC2WEaId6E",
  authDomain: "dharika-b2702.firebaseapp.com",
  projectId: "dharika-b2702",
  storageBucket: "dharika-b2702.firebasestorage.app",
  messagingSenderId: "27661438063",
  appId: "1:27661438063:web:e99e5403b45f1da665119a",
  measurementId: "G-V50V6BX7N9"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
