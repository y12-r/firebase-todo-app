import './style.css';
import { auth, db } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { signOut } from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore';

const userEmail = document.querySelector('#user-email');
const todoForm = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');
const filterAll = document.querySelector('#filter-all');
const filterIncomplete = document.querySelector('#filter-incomplete');
const filterCompleted = document.querySelector('#filter-completed');

function displayTodos(itemsQuerySnapshot, user) {
  todoList.innerHTML = '';

  for (const itemDocSnapshot of itemsQuerySnapshot.docs) {
    const item = itemDocSnapshot.data();

    const li = document.createElement('li');

    // チェックボックス
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.checked;
    li.appendChild(checkbox);

    checkbox.addEventListener('change', async () => {
      const itemDocRef = doc(db, 'todo', user.uid, 'items', itemDocSnapshot.id);

      await updateDoc(itemDocRef, {
        checked: checkbox.checked,
      });
    });

    // タイトル
    const title = document.createElement('input');
    title.type = 'text';
    title.value = item.title;
    li.appendChild(title);

    title.addEventListener('change', async () => {
      const itemDocRef = doc(db, 'todo', user.uid, 'items', itemDocSnapshot.id);

      await updateDoc(itemDocRef, {
        title: title.value,
      });
    });

    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';

    li.appendChild(deleteButton);

    deleteButton.addEventListener('click', async () => {
      const itemDocRef = doc(db, 'todo', user.uid, 'items', itemDocSnapshot.id);

      await deleteDoc(itemDocRef);
      li.remove();
    });

    // リストに追加
    todoList.appendChild(li);
  }
}

onAuthStateChanged(auth, async (user) => {
  if (user) {
    console.log('ログインしています');
    console.log(user.email);

    userEmail.textContent = user.email;
    const itemsCollectionRef = collection(db, 'todo', user.uid, 'items');
    const itemsQuerySnapshot = await getDocs(itemsCollectionRef);

    displayTodos(itemsQuerySnapshot, user);

    filterAll.addEventListener('click', async () => {
      const itemsCollectionRef = collection(db, 'todo', user.uid, 'items');
      const itemsQuerySnapshot = await getDocs(itemsCollectionRef);

      console.log(itemsQuerySnapshot.docs);
      displayTodos(itemsQuerySnapshot, user);
    });

    filterIncomplete.addEventListener('click', async () => {
      const itemsCollectionRef = collection(db, 'todo', user.uid, 'items');

      const incompleteQuery = query(
        itemsCollectionRef,
        where('checked', '==', false),
      );

      const incompleteQuerySnapshot = await getDocs(incompleteQuery);

      console.log(incompleteQuerySnapshot.docs);
      displayTodos(incompleteQuerySnapshot, user);
    });

    filterCompleted.addEventListener('click', async () => {
      const itemsCollectionRef = collection(db, 'todo', user.uid, 'items');

      const completedQuery = query(
        itemsCollectionRef,
        where('checked', '==', true),
      );

      const completedQuerySnapshot = await getDocs(completedQuery);

      console.log(completedQuerySnapshot.docs);
      displayTodos(completedQuerySnapshot, user);
    });

    todoForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const title = todoInput.value;

      await addDoc(collection(db, 'todo', user.uid, 'items'), {
        title: title,
        checked: false,
      });

      todoInput.value = '';

      const itemsCollectionRef = collection(db, 'todo', user.uid, 'items');
      const itemsQuerySnapshot = await getDocs(itemsCollectionRef);

      displayTodos(itemsQuerySnapshot, user);
    });
  } else {
    console.log('ログインしていません');
    window.location.assign('index.html');
  }
});

const signOutButton = document.querySelector('#sign-out');

signOutButton.addEventListener('click', () => {
  signOut(auth);
});
