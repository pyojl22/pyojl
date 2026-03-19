import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBoSLcsd1IQWjw80BwJG6X7rYOd161zXkM',
  authDomain: 'calander-to-do.firebaseapp.com',
  projectId: 'calander-to-do',
  storageBucket: 'calander-to-do.firebasestorage.app',
  messagingSenderId: '837679935000',
  appId: '1:837679935000:web:97d837f6004f3c8d2f9d6d',
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const db = getFirestore(app)
