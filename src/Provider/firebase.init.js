import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAGdt6dqmzyCUaHyIecMCRiUvLGo0tv40o",
  authDomain: "tamannasanjana-c0607.firebaseapp.com",
  projectId: "tamannasanjana-c0607",
  storageBucket: "tamannasanjana-c0607.firebasestorage.app",
  messagingSenderId: "774752184293",
  appId: "1:774752184293:web:213bd2d2fcf5b4c2d5f10c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);