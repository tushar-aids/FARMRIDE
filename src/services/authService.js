import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// Register new user
export async function registerUser(name, phone, password, role, email) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCred.user;

  await sendEmailVerification(user);

  await setDoc(doc(db, 'users', user.uid), {
    name,
    phone,
    email,
    role,
    verified: false,
    createdAt: new Date().toISOString()
  });

  if (role === 'driver') {
    await setDoc(doc(db, 'drivers', user.uid), {
      name,
      phone,
      email,
      rating: 4.0,
      vehicle: null
    });
  }

  return user;
}

// Login user
export async function loginUser(phone, password, role) {
  const q = await import('firebase/firestore');
  const snapshot = await q.getDocs(
    q.query(
      q.collection(db, 'users'),
      q.where('phone', '==', phone),
      q.where('role', '==', role)
    )
  );
  if (snapshot.empty) {
    throw { code: 'auth/user-not-found' };
  }
  const userData = snapshot.docs[0].data();
  const userCred = await signInWithEmailAndPassword(auth, userData.email, password);
  return userCred.user;
}

// Logout
export async function logoutUser() {
  await signOut(auth);
}

// Get user data
export async function getUserData(uid) {
  const docSnap = await getDoc(doc(db, 'users', uid));
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
}