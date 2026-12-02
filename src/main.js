import './style.css';
import { auth } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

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
