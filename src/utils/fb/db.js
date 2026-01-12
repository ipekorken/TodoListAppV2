import {initializeApp} from 'firebase/app';
import {getDatabase} from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyB5JFCQga5OEnyMBynF7ft2mcWxFAuyR08',
  authDomain: 'tigontodoapp.firebaseapp.com',
  databaseURL: 'https://tigontodoapp-default-rtdb.firebaseio.com',
  projectId: 'tigontodoapp',
  storageBucket: 'tigontodoapp.appspot.com',
  messagingSenderId: '951260276506',
  appId: '1:951260276506:web:97624edbca28071792aea3',
  measurementId: 'G-RYD83GC8VS',
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
