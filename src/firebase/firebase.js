import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCK-lR1kwVBh7wq4jT4g-niXXFefmI4bPQ",
  authDomain: "instagram-cd6f9.firebaseapp.com",
  projectId: "instagram-cd6f9",
  storageBucket: "instagram-cd6f9.firebasestorage.app",
  messagingSenderId: "35195887817",
  appId: "1:35195887817:web:02ae9f869ec9cdb6e56d18",
  measurementId: "G-5YJPK7XSCW"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, firestore, storage };
