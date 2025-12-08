// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue, update } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
    apiKey: "AIzaSyD9fzU4LlnC1HM9f92BPheE_DaUCYzpRNM",
    authDomain: "chickunyah.firebaseapp.com",
    databaseURL: "https://chickunyah-default-rtdb.firebaseio.com",
    projectId: "chickunyah",
    storageBucket: "chickunyah.appspot.com",
    messagingSenderId: "SENDER_ID_OPTIONAL",
    appId: "APP_ID_OPTIONAL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue, update };
