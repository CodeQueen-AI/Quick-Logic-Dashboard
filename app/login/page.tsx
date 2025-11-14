"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Poppins } from "next/font/google";
import { loginWithEmail } from "../firebase/authFunctions";
import { FiEye, FiEyeOff } from "react-icons/fi"; // ✅ Import icons

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ Show/Hide state
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
      router.push("/dashboard"); // All users go to dashboard
    } catch (err) {
      alert("Login failed. Check console for details.");
      console.error(err);
    }
  };

  return (
    <div className={`${poppins.className} min-h-screen flex`}>
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-10 lg:px-24">
        <h2 className="text-4xl font-semibold mb-8 text-blue-950 text-center">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-6 w-full md:w-3/4">
          {/* Email */}
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-gray-400 focus:border-blue-900 outline-none py-2 bg-transparent"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"} // ✅ Toggle type
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-400 focus:border-blue-900 outline-none py-2 pr-10 bg-transparent"
              required
            />
            <span
              className="absolute right-2 top-7 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)} // ✅ Toggle function
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-3 rounded-full shadow-md hover:bg-blue-950 transition-all duration-200 cursor-pointer"
          >
            Log In
          </button>

          {/* Signup Link */}
          <p className="text-sm text-center mt-2">
            Don’t have an account?{" "}
            <a href="/register" className="text-blue-800 font-medium hover:underline">
              Sign Up
            </a>
          </p>
        </form>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <img src="/Login Img.png" alt="Login illustration" className="object-cover w-full" />
      </div>
    </div>
  );
}
