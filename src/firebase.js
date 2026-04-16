import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCu8GnULTaSfxcOAkkYu-eA7sbcD3JudAE",
  authDomain: "farmride.firebaseapp.com",
  projectId: "farmride",
  storageBucket: "farmride.firebasestorage.app",
  messagingSenderId: "898521956040",
  appId: "1:898521956040:web:de7c85c2d80245c3eeaffd"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;