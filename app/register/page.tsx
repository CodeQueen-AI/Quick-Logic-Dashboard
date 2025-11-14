

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Poppins } from "next/font/google";
import { signUpWithEmail } from "../firebase/authFunctions";
import { FiEye, FiEyeOff } from "react-icons/fi";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await signUpWithEmail(email, password);
      alert("Signup successful!");
      router.push("/dashboard"); // all users go to dashboard
    } catch (err) {
      alert("Signup failed. Check console for details.");
      console.error(err);
    }
  };

  return (
    <div className={`${poppins.className} min-h-screen flex `}>
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-10 lg:px-24">
        <h2 className="text-4xl font-semibold mb-8 text-blue-950">
          Create Your Account
        </h2>

        <form onSubmit={handleSignUp} className="space-y-6 w-full md:w-3/4">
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
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-400 focus:border-blue-900 outline-none py-2 pr-10 bg-transparent"
              required
            />
            <span
              className="absolute right-2 top-7 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border-b border-gray-400 focus:border-blue-900 outline-none py-2 pr-10 bg-transparent"
              required
            />
            <span
              className="absolute right-2 top-7 cursor-pointer text-gray-500"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-3 rounded-full shadow-md hover:bg-blue-950 transition-all duration-200 cursor-pointer"
          >
            Sign Up
          </button>

          {/* Login link */}
          <p className="text-sm text-center mt-2">
            Already have an account?{" "}
            <a href="/login" className="text-blue-800 font-medium hover:underline">
              Log In
            </a>
          </p>
        </form>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <img src="/Signup Img.png" alt="Signup illustration" className="object-cover w-full" />
      </div>
    </div>
  );
}
