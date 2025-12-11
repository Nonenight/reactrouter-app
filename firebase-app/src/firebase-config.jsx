// firebase-config.jsx
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHfAsS82kMKvS9MHTzQJ9FYvcJoU5joRg",
  authDomain: "react-database-app-4372d.firebaseapp.com",
  projectId: "react-database-app-4372d",
  storageBucket: "react-database-app-4372d.firebasestorage.app",
  messagingSenderId: "508922839511",
  appId: "1:508922839511:web:7bc447369e64ce0f4f8b92",
  measurementId: "G-782VVEFKFT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Firestore DB 인스턴스 생성
const db = getFirestore(app);
export { analytics, db };