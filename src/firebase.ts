import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: 'AIzaSyBlfj08FssCGG5Lk9kc5tT0ilnSkuRmOPI',
  authDomain: 'jelajah-kata-9c8f2.firebaseapp.com',
  databaseURL: 'https://jelajah-kata-9c8f2-default-rtdb.firebaseio.com',
  projectId: 'jelajah-kata-9c8f2',
  storageBucket: 'jelajah-kata-9c8f2.firebasestorage.app',
  messagingSenderId: '1097560725351',
  appId: '1:1097560725351:web:dff4a86f4795bf834881c2',
  measurementId: 'G-96JCBGCHKD',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics failures in restricted environments
    });
}
