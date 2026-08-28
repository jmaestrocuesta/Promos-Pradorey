// Sustituye al window.storage de Claude Artifacts, usando Firebase Firestore.
// Implementa la misma interfaz (get/set/delete/list) para no tener que tocar
// la lógica de App.jsx: solo cambia de dónde viene el objeto `storage`.

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Todos los datos de la app viven en una única colección de Firestore.
// La clave de cada registro (p. ej. "promo:ab12cd", "active-vintages") se
// guarda tal cual como ID del documento.
const COLLECTION = "bodega_kv";

// Nos autenticamos de forma anónima para que las reglas de seguridad de
// Firestore puedan exigir `request.auth != null` sin necesitar login real.
// Ver README.md para las reglas recomendadas.
let authReady;
function ensureAuth() {
  if (!authReady) {
    authReady = new Promise((resolve, reject) => {
      const unsub = onAuthStateChanged(
        auth,
        (user) => {
          if (user) {
            unsub();
            resolve(user);
          }
        },
        reject
      );
      signInAnonymously(auth).catch(reject);
    });
  }
  return authReady;
}

function sanitizeKey(key) {
  // Firestore no permite "/" en el ID del documento.
  return String(key).replace(/\//g, "__");
}

export const storage = {
  // shared se ignora: en esta versión toda la app comparte una única colección.
  async get(key, _shared) {
    await ensureAuth();
    const ref = doc(db, COLLECTION, sanitizeKey(key));
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      throw new Error(`Key not found: ${key}`);
    }
    return { key, value: snap.data().value, shared: !!_shared };
  },

  async set(key, value, _shared) {
    await ensureAuth();
    const ref = doc(db, COLLECTION, sanitizeKey(key));
    await setDoc(ref, { key, value, updatedAt: Date.now() });
    return { key, value, shared: !!_shared };
  },

  async delete(key, _shared) {
    await ensureAuth();
    const ref = doc(db, COLLECTION, sanitizeKey(key));
    await deleteDoc(ref);
    return { key, deleted: true, shared: !!_shared };
  },

  async list(prefix, _shared) {
    await ensureAuth();
    const snap = await getDocs(collection(db, COLLECTION));
    const keys = [];
    snap.forEach((d) => {
      const k = d.data().key || d.id;
      if (!prefix || k.startsWith(prefix)) keys.push(k);
    });
    return { keys, prefix, shared: !!_shared };
  },
};
