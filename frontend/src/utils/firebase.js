// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {GoogleAuthProvider, getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "multi-agent-ai-76159.firebaseapp.com",
  projectId: "multi-agent-ai-76159",
  storageBucket: "multi-agent-ai-76159.firebasestorage.app",
  messagingSenderId: "796776338850",
  appId: "1:796776338850:web:ecf8eb06f8fe5235e04efb",
  measurementId: "G-JC7TR6T115"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();