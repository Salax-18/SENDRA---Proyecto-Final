
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAOl7a3bG3EY5VOHubiJPDDyN1H2CpgL-g',
  authDomain: 'sendra-465ff.firebaseapp.com',
  projectId: 'sendra-465ff',
  storageBucket: 'sendra-465ff.firebasestorage.app',
  messagingSenderId: '483776344601',
  appId: '1:483776344601:web:cac58e1d918520b3ddf088'
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
