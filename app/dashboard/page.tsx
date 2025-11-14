"use client";
import { useState } from "react";
import Link from "next/link"; 
import { usePathname } from "next/navigation"; 
import { CgProfile } from "react-icons/cg";
import { GoTasklist } from "react-icons/go";
import { TbReportSearch } from "react-icons/tb";
import { CalendarCheck, CalendarX } from "lucide-react";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Profile", icon: <CgProfile />, path: "/profile" },
    { label: "Daily Attendance", icon: <CalendarCheck />, path: "/attendance" },
    { label: "Task Hub", icon: <GoTasklist />, path: "/tasks" },
    { label: "Performance", icon: <GoTasklist />, path: "/performance" },
    { label: "Reports & History", icon: <TbReportSearch />, path: "/reports" },
    { label: "Leave Portal", icon: <CalendarX />, path: "/leave" },
  ];

  return (
    <aside
      className={`${poppins.className} w-64 bg-white p-5 flex flex-col border-r border-gray-300`} 
      // ✅ Added border-r for the vertical line
    >
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img src="/logo.jpg" alt="SmartTrack Logo" className="w-20 h-20" />
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-3 font-medium">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl text-black hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 cursor-pointer ${
              pathname === item.path ? "bg-blue-100 text-blue-700 shadow-lg" : ""
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
