import { db } from '../firebase';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';

// Saari available rides fetch karo
export async function getAllRides() {
  const q = query(
    collection(db, 'rides'),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

// Driver ki rides fetch karo
export async function getDriverRides(driverPhone) {
  const q = query(
    collection(db, 'rides'),
    where('driverPhone', '==', driverPhone)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

// Nayi ride add karo
export async function addRide(rideData) {
  const docRef = await addDoc(collection(db, 'rides'), {
    ...rideData,
    status: 'available',
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

// Ride book karo
export async function bookRide(rideId, farmerData) {
  const rideRef = doc(db, 'rides', rideId);
  await updateDoc(rideRef, {
    status: 'booked',
    bookedBy: farmerData.uid,
    bookedByName: farmerData.name,
    bookedByPhone: farmerData.phone,
    bookedAt: serverTimestamp()
  });
}

// Ride cancel karo
export async function cancelRide(rideId) {
  const rideRef = doc(db, 'rides', rideId);
  await updateDoc(rideRef, {
    status: 'available',
    bookedBy: null,
    bookedByName: null,
    bookedByPhone: null,
    bookedAt: null
  });
}

// Farmer ki booked rides
export async function getFarmerBookings(farmerUid) {
  const q = query(
    collection(db, 'rides'),
    where('bookedBy', '==', farmerUid)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}