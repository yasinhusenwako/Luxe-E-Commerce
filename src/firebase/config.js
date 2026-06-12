// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCGP8Hh-KVmw33aSh-HzyGY3fujsneEL9A",
  authDomain: "luxe-4c274.firebaseapp.com",
  projectId: "luxe-4c274",
  storageBucket: "luxe-4c274.firebasestorage.app",
  messagingSenderId: "546125769741",
  appId: "1:546125769741:web:87346e89227e797bdfb944",
  measurementId: "G-1KDX3SJH86",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize services
export const analytics = getAnalytics(app);
export const storage   = getStorage(app);
export const db        = getFirestore(app);
export const auth      = getAuth(app);

export default app;
