import React, { createContext, useEffect, useState } from 'react';
import app from "../firebase/firebase.config";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    getAuth,
    onAuthStateChanged,
    signOut,
    updateProfile,
} from "firebase/auth";

// setp : 1 create context
export const AuthContext = createContext();

// Initialize Firebase Auth
const auth = getAuth(app);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // console.log(user);

    // user registation function
    const createUser = (email, password) => {
        setLoading(true)
        return  createUserWithEmailAndPassword(auth, email, password)
    }

    const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData);
    };

    // user signIn function
    const signIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Observe auth state
    useEffect(() =>{
        const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false)
        });
        return ()=> {
            unSubscribe();
        }
    },[]);

    // Logout
    const logOut = () => {
        return signOut(auth);
    };

    const authData = {
        user,
        setUser,
        createUser,
        signIn,
        logOut,
        auth,
        loading,
        setLoading,
        updateUser,
    };

    // step : 2 return the created context
    return <AuthContext value={authData}>
        { children }
    </AuthContext>
};

export default AuthProvider;