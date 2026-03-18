import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

let app;
let auth: any;
let db: any;

try {
  // @ts-ignore
  const firebaseConfig = await import('./firebase-applet-config.json');
  app = initializeApp(firebaseConfig.default);
  auth = getAuth(app);
  db = getFirestore(app, firebaseConfig.default.firestoreDatabaseId);
} catch (e) {
  console.warn('Firebase config not found. Please complete setup in the UI.');
}

export { auth, db };
