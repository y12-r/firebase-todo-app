import './style.css';
import { initializeApp } from 'firebase/app';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCxdjL5M6SAzVN8trwOGHgAt8i4Wi1XFiU',
  authDomain: 'fir-todo-app-49a4a.firebaseapp.com',
  projectId: 'fir-todo-app-49a4a',
  storageBucket: 'fir-todo-app-49a4a.firebasestorage.app',
  messagingSenderId: '61736092361',
  appId: '1:61736092361:web:f7555ed1635fc121a6c318',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const form = document.querySelector('#sign-in-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      console.log('サインインしました');
      window.location.assign('todo.html');
    })
    .catch((error) => {
      console.log('エラーが発生しました', error.code);
    });
});
