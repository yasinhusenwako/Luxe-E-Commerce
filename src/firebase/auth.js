// src/firebase/auth.js
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "./config";
import { setUserProfile, fetchUserProfile } from "./firestore";

/**
 * Sign in user with email and password
 */
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

/**
 * Sign up a new user and create their Firestore profile
 */
export const signUp = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile in Firebase Auth
    await updateProfile(user, { displayName: name });
    
    // Create user profile in Firestore with default role 'customer'
    // Unless it's the admin email specified in our design
    const isAdmin = email.toLowerCase() === 'admin@luxe.com';
    await setUserProfile(user.uid, {
      name,
      email,
      role: isAdmin ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
    });

    return { success: true, user };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

/**
 * Sign out the current user
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

/**
 * Listen to authentication state changes
 */
export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Fetch user profile from Firestore to get their role (isAdmin, etc.)
      const profile = await fetchUserProfile(user.uid);
      
      // Fallback if profile doesn't exist in Firestore yet (e.g. if created outside the app)
      const isAdmin = user.email?.toLowerCase() === 'admin@luxe.com' || (profile?.role === 'admin');
      
      // If profile doesn't exist, create it
      if (!profile) {
        await setUserProfile(user.uid, {
          name: user.displayName || 'Luxe Customer',
          email: user.email,
          role: isAdmin ? 'admin' : 'customer',
          createdAt: new Date().toISOString(),
        });
      }

      callback({
        uid: user.uid,
        name: user.displayName || profile?.name || 'Luxe Customer',
        email: user.email,
        isAdmin,
        role: isAdmin ? 'admin' : 'customer',
        ...profile,
      });
    } else {
      callback(null);
    }
  });
};
