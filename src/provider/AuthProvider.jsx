// import React, { createContext, useEffect, useState } from "react";
// export const AuthContext = createContext();
// import app from "../firebase/firebase.config";
// import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";


// const googleProvider = new GoogleAuthProvider();
// const auth = getAuth(app);
// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   console.log(user);
//   const createUser = (email, password) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
//   };
//   const [loading, setLoading] = useState(true);

//   console.log(loading, user);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => {
//       unsubscribe();
//     };
//   }, []);

//   const logOut = () => {
//     return signOut(auth);
//   };



//   const signIn = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };


  

//   const updateUser = (updatedData) => {
//     return updateProfile(auth.currentUser, updatedData);
//   };
//   const googleSignIn = () => {
//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);
// }




//   const authData = {
//     user,
//     setUser,
//     createUser,
//     logOut,
//     signIn,
//     loading,
//     setLoading,
//     updateUser,
//     googleSignIn,
//   };
//   return <AuthContext value={authData}>{children}</AuthContext>;
// };

// export default AuthProvider;


import React, { createContext, useEffect, useState } from "react";
import app from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

export const AuthContext = createContext();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(10000); // Initial balance

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };

  const logOut = () => {
    return signOut(auth);
  };

  const payBill = (amount) => {
    if (balance >= amount) {
      setBalance(balance - amount);
      return true;
    }
    return false;
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };
  

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const authData = {
    user,
    setUser,
    loading,
    setLoading,
    balance,
    setBalance,
    createUser,
    signIn,
    googleSignIn,
    updateUser,
    logOut,
    payBill,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;