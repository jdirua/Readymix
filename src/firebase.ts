import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";
import { getPerformance } from "firebase/performance";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);
const analytics = getAnalytics(app);
const perf = getPerformance(app);

// Set persistence to local storage to survive redirects
setPersistence(auth, browserLocalPersistence);

// Collection Names
export const COLLECTIONS = {
  PAGES: 'pages',
  PRODUCTS: 'products',
  SERVICES: 'services',
  LOCATIONS: 'locations',
  CONTACT_SUBMISSIONS: 'contact_submissions',
  QUOTE_REQUESTS: 'quote_requests',
  USERS: 'users',
  ARCHIVED_CONTACT_SUBMISSIONS: 'archived_contact_submissions',
  ARCHIVED_QUOTE_REQUESTS: 'archived_quote_requests',
};

export { db, storage, auth, analytics, perf };
