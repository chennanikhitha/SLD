import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCmydKOCvGC40CHlvlGxjc5OMFn83SWACo",
    authDomain: "login-example-2cece.firebaseapp.com",
    projectId: "login-example-2cece",
    storageBucket: "login-example-2cece.firebasestorage.app",
    messagingSenderId: "791939189463",
    appId: "1:791939189463:web:824292e832314527d5be92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


const submit = document.getElementById('submit');
submit.addEventListener("click", function (event) {
    event.preventDefault()
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            alert("Creating Account")
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage)
            // ..
        });
})