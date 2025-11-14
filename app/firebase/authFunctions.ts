import { auth } from "./firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

// Email/Password Signup
export const signUpWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("Email signup success:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Email signup failed:", error.code, error.message);
    throw error;
  }
};

// Email/Password Login
export const loginWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Email login success:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Email login failed:", error.code, error.message);
    throw error;
  }
};
