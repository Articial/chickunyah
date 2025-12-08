// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue, update } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
    apiKey: "AIzaSyD9fzU4LlnC1HM9f92BPheE_DaUCYzpRNM",
    authDomain: "chickunyah.firebaseapp.com",
    projectId: "chickunyah",
    storageBucket: "chickunyah.firebasestorage.app",
    messagingSenderId: "214130441312",
    appId: "1:214130441312:web:42affd07c36195e1155705",
    measurementId: "G-198NQ4Z8HM",
    databaseURL: "https://chickunyah-default-rtdb.firebaseio.com" // Default for US Central
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue, update };
