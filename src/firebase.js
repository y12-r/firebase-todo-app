import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCxdjL5M6SAzVN8trwOGHgAt8i4Wi1XFiU',
  authDomain: 'fir-todo-app-49a4a.firebaseapp.com',
  projectId: 'fir-todo-app-49a4a',
  storageBucket: 'fir-todo-app-49a4a.firebasestorage.app',
  messagingSenderId: '61736092361',
  appId: '1:61736092361:web:f7555ed1635fc121a6c318',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
