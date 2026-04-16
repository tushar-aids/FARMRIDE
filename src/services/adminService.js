import { db } from '../firebase';
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';

const COMMISSION = 0.05; // 5%

// Saare users fetch karo
export async function getAllUsers() {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Saari rides fetch karo
export async function getAllRidesAdmin() {
  const q = query(collection(db, 'rides'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

// User delete karo
export async function deleteUser(uid) {
  await deleteDoc(doc(db, 'users', uid));
}

// Driver verify karo
export async function verifyDriver(uid) {
  await updateDoc(doc(db, 'users', uid), { verified: true });
  await updateDoc(doc(db, 'drivers', uid), { verified: true });
}

// Commission calculate karo
export function calcCommission(fare) {
  const commission = Math.round(fare * COMMISSION);
  const driverEarning = fare - commission;
  return { commission, driverEarning };
}

// Stats calculate karo
export function calcStats(rides, users) {
  const totalRides = rides.length;
  const bookedRides = rides.filter(r => r.status === 'booked').length;
  const totalFare = rides.reduce((a, r) => a + (r.fare || 0), 0);
  const totalCommission = Math.round(totalFare * COMMISSION);
  const totalDriverEarnings = totalFare - totalCommission;
  const totalFarmers = users.filter(u => u.role === 'farmer').length;
  const totalDrivers = users.filter(u => u.role === 'driver').length;

  return {
    totalRides,
    bookedRides,
    totalFare,
    totalCommission,
    totalDriverEarnings,
    totalFarmers,
    totalDrivers
  };
}