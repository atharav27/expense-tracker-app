// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {initializeAuth, getReactNativePersistence} from 'firebase/auth';
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApSA1DkR9rOacFdZItDUPxUYTWMoYTcYw",
  authDomain: "expense-tracker-8f245.firebaseapp.com",
  projectId: "expense-tracker-8f245",
  storageBucket: "expense-tracker-8f245.firebasestorage.app",
  messagingSenderId: "938257977129",
  appId: "1:938257977129:web:d0cdc2be60cca6f2aa3138"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//auth

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage) 
  });
//db
export const firestore = getFirestore(app)