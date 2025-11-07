// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBGHUQ07VybWwL6W8Skjpb-Q9AqUMuPLuM",
  authDomain: "mi-app-87e8d.firebaseapp.com",
  projectId: "mi-app-87e8d",
  storageBucket: "mi-app-87e8d.appspot.com", // corrígelo si tu consola dice appspot.com
  messagingSenderId: "917463557793",
  appId: "1:917463557793:web:fe54ce597a60a7d95cb2e0",
};

export const app = initializeApp(firebaseConfig); // <- NOMBRE EXACTO: app
export const auth = getAuth(app);
export const db  = getFirestore(app);