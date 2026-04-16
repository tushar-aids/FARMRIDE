import { db } from '../firebase';
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  where
} from 'firebase/firestore';

// User profile fetch karo
export async function getUserProfile(uid) {
  const docSnap = await getDoc(doc(db, 'users', uid));
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}

// Vehicle add/update karo
export async function saveVehicle(uid, vehicleData) {
  await updateDoc(doc(db, 'users', uid), {
    vehicle: vehicleData
  });
  await updateDoc(doc(db, 'drivers', uid), {
    vehicle: vehicleData
  });
}

// Saare drivers fetch karo
export async function getAllDrivers() {
  const snapshot = await getDocs(collection(db, 'drivers'));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

// Driver by phone fetch karo
export async function getDriverByPhone(phone) {
  const q = query(
    collection(db, 'drivers'),
    where('phone', '==', phone)
  );
  const snapshot = await getDocs(q);
  if (!snapshot.empty) {
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
  }
  return null;
}

// User profile update karo
export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, 'users', uid), data);
}