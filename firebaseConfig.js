import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCmydKOCvGC40CHlvlGxjc5OMFn83SWACo",
    authDomain: "login-example-2cece.firebaseapp.com",
    projectId: "login-example-2cece",
    storageBucket: "login-example-2cece.appspot.com",
    messagingSenderId: "791939189463",
    appId: "1:791939189463:web:824292e832314527d5be92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, addDoc, collection };