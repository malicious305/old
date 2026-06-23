import { initializeApp } from "firebase/app";
import {getAuth , GoogleAuthProvider} from 'firebase/auth'
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDr4vRLqvN_33uXsNIPILapMw5NRMJb-zo",
  authDomain: "react-6ac61.firebaseapp.com",
  projectId: "react-6ac61",
  storageBucket: "react-6ac61.firebasestorage.app",
  messagingSenderId: "982751487297",
  appId: "1:982751487297:web:8dbf1ae826dc7a843d2dc0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);