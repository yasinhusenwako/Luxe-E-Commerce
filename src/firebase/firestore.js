// src/firebase/firestore.js
// CRUD utilities for Firestore collections: products, orders, reviews, users

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "./config";

/* ─────────────────────────────────────────────
   COLLECTION NAMES
───────────────────────────────────────────── */
export const COLLECTIONS = {
  PRODUCTS: "products",
  ORDERS:   "orders",
  REVIEWS:  "reviews",
  USERS:    "users",
};

/* ─────────────────────────────────────────────
   PRODUCTS
───────────────────────────────────────────── */

/** Fetch all products */
export const fetchAllProducts = async () => {
  const snap = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/** Fetch a single product by Firestore document ID */
export const fetchProduct = async (productId) => {
  const snap = await getDoc(doc(db, COLLECTIONS.PRODUCTS, productId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

/** Fetch products by category */
export const fetchProductsByCategory = async (category) => {
  const q = query(
    collection(db, COLLECTIONS.PRODUCTS),
    where("category", "==", category)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/** Create or overwrite a product document */
export const setProduct = async (productId, data) => {
  await setDoc(doc(db, COLLECTIONS.PRODUCTS, productId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

/** Add a brand-new product (auto-generated ID) */
export const addProduct = async (data) => {
  const ref = await addDoc(collection(db, COLLECTIONS.PRODUCTS), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

/** Update specific fields on a product */
export const updateProduct = async (productId, fields) => {
  await updateDoc(doc(db, COLLECTIONS.PRODUCTS, productId), {
    ...fields,
    updatedAt: serverTimestamp(),
  });
};

/** Delete a product */
export const deleteProduct = async (productId) => {
  await deleteDoc(doc(db, COLLECTIONS.PRODUCTS, productId));
};

/** Batch-write multiple products (used for seeding) */
export const batchWriteProducts = async (products) => {
  const batch = writeBatch(db);
  products.forEach((p) => {
    const ref = doc(db, COLLECTIONS.PRODUCTS, p.id);
    batch.set(ref, { ...p, updatedAt: serverTimestamp() });
  });
  await batch.commit();
};

/* ─────────────────────────────────────────────
   ORDERS
───────────────────────────────────────────── */

/** Fetch all orders for a specific user UID */
export const fetchUserOrders = async (uid) => {
  const q = query(
    collection(db, COLLECTIONS.ORDERS),
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/** Fetch all orders (admin) */
export const fetchAllOrders = async () => {
  const q = query(
    collection(db, COLLECTIONS.ORDERS),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/** Create a new order */
export const createOrder = async (orderData) => {
  const ref = await addDoc(collection(db, COLLECTIONS.ORDERS), {
    ...orderData,
    createdAt: serverTimestamp(),
  });
  return ref.id;
};

/** Update order status */
export const updateOrderStatus = async (orderId, status) => {
  await updateDoc(doc(db, COLLECTIONS.ORDERS, orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
};

/* ─────────────────────────────────────────────
   REVIEWS
───────────────────────────────────────────── */

/** Fetch reviews for a product */
export const fetchProductReviews = async (productId) => {
  const q = query(
    collection(db, COLLECTIONS.REVIEWS),
    where("productId", "==", productId),
    orderBy("createdAt", "desc"),
    limit(20)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/** Add a review */
export const addReview = async (reviewData) => {
  const ref = await addDoc(collection(db, COLLECTIONS.REVIEWS), {
    ...reviewData,
    createdAt: serverTimestamp(),
  });
  return ref.id;
};

/* ─────────────────────────────────────────────
   USERS (profiles, saved to Firestore)
───────────────────────────────────────────── */

/** Get user profile document */
export const fetchUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  if (!snap.exists()) return null;
  return { uid, ...snap.data() };
};

/** Set/create user profile */
export const setUserProfile = async (uid, data) => {
  await setDoc(
    doc(db, COLLECTIONS.USERS, uid),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  );
};

/** Fetch all user profiles */
export const fetchAllUsers = async () => {
  const snap = await getDocs(collection(db, COLLECTIONS.USERS));
  return snap.docs.map((d) => ({ id: d.id, uid: d.id, ...d.data() }));
};

