

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA8p4wOBfPLb1U75GgO3rWwz3H0cIRQSwc",
  authDomain: "employee-system-99f93.firebaseapp.com",
  projectId: "employee-system-99f93",
  storageBucket: "employee-system-99f93.appspot.com",
  messagingSenderId: "519179127413",
  appId: "1:519179127413:web:68e94226b877ac5beb063c",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
