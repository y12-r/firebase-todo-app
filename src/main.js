import './style.css';
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCxdjL5M6SAzVN8trwOGHgAt8i4Wi1XFiU',
  authDomain: 'fir-todo-app-49a4a.firebaseapp.com',
  projectId: 'fir-todo-app-49a4a',
  storageBucket: 'fir-todo-app-49a4a.firebasestorage.app',
  messagingSenderId: '61736092361',
  appId: '1:61736092361:web:f7555ed1635fc121a6c318',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
