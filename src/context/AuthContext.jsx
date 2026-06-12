import React, { createContext, useContext, useState, useEffect } from 'react';
import { signIn, signUp, signOutUser, subscribeToAuthChanges } from '../firebase/auth';
import { fetchAllUsers } from '../firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Monitor auth state changes
  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);

      // If user is admin, fetch all users from Firestore
      if (firebaseUser?.isAdmin) {
        try {
          const allUsers = await fetchAllUsers();
          setUsers(allUsers);
        } catch (error) {
          console.error("Error fetching all users: ", error);
        }
      } else {
        setUsers([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    const result = await signIn(email, password);
    setLoading(false);
    return result;
  };

  const register = async (name, email, password) => {
    setLoading(true);
    const result = await signUp(name, email, password);
    setLoading(false);
    return result;
  };

  const logout = async () => {
    setLoading(true);
    const result = await signOutUser();
    setUser(null);
    setUsers([]);
    setLoading(false);
    return result;
  };

  const isAdmin = user?.isAdmin || false;

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-surface text-on-surface">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <p className="text-xs font-bold tracking-widest uppercase text-on-surface-variant animate-pulse">
            LUXE
          </p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{
      user,
      users,
      login,
      register,
      logout,
      isAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
};

