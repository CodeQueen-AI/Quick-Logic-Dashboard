"use client";
import { useRouter } from "next/navigation";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function HomePage() {
  const router = useRouter();

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen${poppins.className}`}
    >
      <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl text-center w-[90%] max-w-md border border-gray-100">
        <h1 className="text-4xl font-semibold mb-4 text-gray-800 tracking-tight">
          Welcome 👋
        </h1>
        <p className="text-gray-600 mb-8 text-base">
          Please choose an option to continue
        </p>

        <div className="space-y-4">
          <button
            onClick={() => router.push("/login")}
            className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-3 rounded-xl font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            Register
          </button>
        </div>

        <div className="mt-8 text-xs text-black">
          © {new Date().getFullYear()} QuickLogic All rights reserved.
        </div>
      </div>
    </div>
  );
}
