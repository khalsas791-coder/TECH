import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDHPIbFbAudptWRN26xG8dFmGGJVAa7kNA",
  authDomain: "tech-60a2f.firebaseapp.com",
  projectId: "tech-60a2f",
  storageBucket: "tech-60a2f.firebasestorage.app",
  messagingSenderId: "995832023070",
  appId: "1:995832023070:web:f5f1375dd36e512cbe060f",
  measurementId: "G-2P30ZW8ZW6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);