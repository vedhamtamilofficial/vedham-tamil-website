import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAL7sYsz_PAXkrt1zJ8MT2NLqbI3ldTU4c",
  authDomain: "vedham-tamil.firebaseapp.com",
  projectId: "vedham-tamil",
  storageBucket: "vedham-tamil.firebasestorage.app",
  messagingSenderId: "484764147467",
  appId: "1:484764147467:web:52b359be242799425a0c0e",
  measurementId: "G-2H258B6W3C"
};

// Initialize Firebase only once
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Export Firestore
export const db = getFirestore(app);