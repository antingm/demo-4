// Firebase configuration for demo-4
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
    apiKey: "AIzaSyCdJVpMtyfjwF1HIlB5ZkQfEsuwT2LgUdY",
    authDomain: "ultra-cleaned.firebaseapp.com",
    projectId: "ultra-cleaned",
    storageBucket: "ultra-cleaned.firebasestorage.app",
    messagingSenderId: "982190149906",
    appId: "1:982190149906:web:708db84cff9ab8558ea3cb",
    measurementId: "G-PNMYDRZY7Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
