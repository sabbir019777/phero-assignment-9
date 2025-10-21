// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcIXWeWUAthrVq_JWNlXzfO7CISm24HMU",
  authDomain: "greennest-project.firebaseapp.com",
  projectId: "greennest-project",
  storageBucket: "greennest-project.firebasestorage.app",
  messagingSenderId: "534078523307",
  appId: "1:534078523307:web:cf427a131b032b213b34ee",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;