import { initializeApp } from "firebase/app";
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
	apiKey: "AIzaSyAhwNxpq2PegkQO0rzR0nmcA3ofAKOgiCY",
	authDomain: "todos-rs.firebaseapp.com",
	projectId: "todos-rs",
	storageBucket: "todos-rs.firebasestorage.app",
	messagingSenderId: "296575075399",
	appId: "1:296575075399:web:af8c21e052ca8b853f9d62",
	databaseURL: "https://todos-rs-default-rtdb.europe-west1.firebasedatabase.app/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
