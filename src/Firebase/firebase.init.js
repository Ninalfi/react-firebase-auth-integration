//Danger!!!
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAaxTNyB6G3Ooc2hjjNl7wG4O_LdNtDgPE",
  authDomain: "react-firebase-auth-inte-fe24f.firebaseapp.com",
  projectId: "react-firebase-auth-inte-fe24f",
  storageBucket: "react-firebase-auth-inte-fe24f.firebasestorage.app",
  messagingSenderId: "524196345819",
  appId: "1:524196345819:web:036708893c06281886d9fe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);