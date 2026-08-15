import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzT0d9kLAgBQ9nJNED0VqTreqUfLLixf0",
  authDomain: "cafe-website-4552a.firebaseapp.com",
  projectId: "cafe-website-4552a",
  storageBucket: "cafe-website-4552a.firebasestorage.app",
  messagingSenderId: "502075808166",
  appId: "1:502075808166:web:4cbef5bd54cb0514a19767",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;