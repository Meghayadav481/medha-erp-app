import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyDLuxprQe3cPn_BXt5JsI1HKnJhFiHgnAM",
  authDomain: "medha-erp-app.firebaseapp.com",
  projectId: "medha-erp-app",
  storageBucket: "medha-erp-app.firebasestorage.app",
  messagingSenderId: "340182852284",
  appId: "1:340182852284:web:2c4ca93648e6a6e38466b9",
  measurementId: "G-PMPVR5G0LJ",
};

const app = initializeApp(firebaseConfig);

// ✅ AUTH (already correct)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// ✅ FIRESTORE (NEW)
export const db = getFirestore(app);
