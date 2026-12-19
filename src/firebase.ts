
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhaGn3UBOwccXWEnIfdf7kkzVIAXd5pIo",
  authDomain: "pilates-with-janice.firebaseapp.com",
  projectId: "pilates-with-janice",
  storageBucket: "pilates-with-janice.firebasestorage.app",
  messagingSenderId: "1047742614827",
  appId: "1:1047742614827:web:a38b1977cee3c837fe496e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
