// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDiytmZt7y3mohzzFlay8mpsJyAUZKyRCU",
  authDomain: "form-validation-7d071.firebaseapp.com",
  projectId: "form-validation-7d071",
  storageBucket: "form-validation-7d071.firebasestorage.app",
  messagingSenderId: "818680442446",
  appId: "1:818680442446:web:6528ff71762fc5e81d1d1f",
  measurementId: "G-REEXXH31RG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);  

export const db = getFirestore(app);
