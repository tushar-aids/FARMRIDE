import { db } from '../firebase';
import {
  doc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';

// Rating submit karo
export async function submitRating(rideId, driverId, driverPhone, farmerName, rating, review) {
  // Rating collection mein save karo
  await addDoc(collection(db, 'ratings'), {
    rideId,
    driverId,
    driverPhone,
    farmerName,
    rating,
    review,
    createdAt: serverTimestamp()
  });

  // Driver ka average rating update karo
  const ratingsSnap = await getDocs(
    query(collection(db, 'ratings'), where('driverPhone', '==', driverPhone))
  );

  const allRatings = ratingsSnap.docs.map(d => d.data().rating);
  const avgRating = allRatings.reduce((a, b) => a + b, 0) / allRatings.length;
  const roundedAvg = Math.round(avgRating * 10) / 10;

  // Drivers collection mein update karo
  await updateDoc(doc(db, 'drivers', driverId), {
    rating: roundedAvg
  });

  // Users collection mein bhi update karo
  await updateDoc(doc(db, 'users', driverId), {
    rating: roundedAvg
  });
}

// Ride ki rating check karo — already rated hai kya
export async function checkAlreadyRated(rideId) {
  const snap = await getDocs(
    query(collection(db, 'ratings'), where('rideId', '==', rideId))
  );
  return !snap.empty;
}

// Driver ki saari ratings fetch karo
export async function getDriverRatings(driverPhone) {
  const snap = await getDocs(
    query(collection(db, 'ratings'), where('driverPhone', '==', driverPhone))
  );
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}