import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDqSuVzXVuDQZ9LW8lpvreQAmbRRD_kL0Q",
  authDomain: "pokedex-bia.firebaseapp.com",
  projectId: "pokedex-bia",
  storageBucket: "pokedex-bia.firebasestorage.app",
  messagingSenderId: "1072955277447",
  appId: "1:1072955277447:web:6c5bd8715cfda762703822",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);