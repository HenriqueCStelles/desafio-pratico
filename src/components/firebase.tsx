// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCVzorUs6pLNG7_M7KgGLe5D-pLlMLddNk",
  authDomain: "avaliacao-auth.firebaseapp.com",
  projectId: "avaliacao-auth",
  storageBucket: "avaliacao-auth.firebasestorage.app",
  messagingSenderId: "348229027641",
  appId: "1:348229027641:web:322850968055bd87680ae8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth();
export const db = getFirestore(app);
export default app;
