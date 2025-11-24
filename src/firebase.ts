// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBfscQs1D4FK8QYieSDWq_NTx0DNzEFjRs",
  authDomain: "mytravelblog-ae2da.firebaseapp.com",
  projectId: "mytravelblog-ae2da",
  storageBucket: "mytravelblog-ae2da.appspot.com",
  messagingSenderId: "633190505448",
  appId: "1:633190505448:web:f97d3acb8ac463bd89625d",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
