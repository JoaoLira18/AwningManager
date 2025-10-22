import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDNDPCURRVjxfZQ7VpIe7WmYau9vhySVQo",
  authDomain: "awningapp.firebaseapp.com",
  projectId: "awningapp",
  storageBucket: "awningapp.firebasestorage.app",
  messagingSenderId: "703772789885",
  appId: "1:703772789885:web:57fc1ebe1374dfd8a3b514",
  measurementId: "G-VM90GMZYE6"
};

// Initialize Firebase only once
const app = initializeApp(firebaseConfig);

// Export services
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore(app);
// const analytics = getAnalytics(app);
export const storage = getStorage(app);