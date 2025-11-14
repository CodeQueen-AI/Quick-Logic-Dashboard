"use client";

import Image from "next/image";
import { Bell } from "lucide-react";
import { Poppins } from "next/font/google";

// ✅ Importing & setting up Poppins font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function EmployeeNavbar({ pageTitle = "Profile", profileImg = "/logo.jpg" }) {
  return (
    <nav
      className={`w-full bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-8 py-4 ${poppins.className}`}
    >
      {/* Left Section - Title */}
      <h1 className="text-lg font-semibold font-serif text-blue-950 tracking-wide">
        Employee – <span className="text-blue-600">{pageTitle}</span>
      </h1>

      {/* Right Section - Notification + Profile */}
      <div className="flex items-center gap-6">
        {/* Notification Icon */}
        <button className="relative">
          <Bell className="text-gray-600 hover:text-blue-600 transition" size={22} />
          <span className="absolute top-0 right-0 bg-red-500 w-2.5 h-2.5 rounded-full"></span>
        </button>

        {/* Profile Picture */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500 shadow-sm">
            <Image
              src={profileImg}
              alt="Profile Picture"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
