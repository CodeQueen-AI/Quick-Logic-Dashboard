

"use client";

import { useState } from "react";
import { CalendarDays, MessageSquare, Home, Upload } from "lucide-react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function LeavePortal() {
  const [leaveReason, setLeaveReason] = useState("");
  const [isWFH, setIsWFH] = useState(false);
  const feedbacks = [
    { id: 1, text: "Great progress this week! Keep it consistent." },
    { id: 2, text: "Remember to submit your daily updates on time." },
  ];

  return (
    <div
      className={`${poppins.className} min-h-screen px-10 py-16`}
    >
      {/* Heading */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-semibold text-gray-800">
          Employee Leave & Work Management
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Manage your leaves, get feedback, and toggle work-from-home mode
        </p>
      </header>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Leave Request Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <CalendarDays className="text-indigo-600" size={24} />
            <h2 className="text-2xl font-semibold text-gray-800">
              Leave Request
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Select Date
              </label>
              <input
                type="date"
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Leave Reason
              </label>
              <textarea
                value={leaveReason}
                onChange={(e) => setLeaveReason(e.target.value)}
                placeholder="Write your reason here..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 h-[100px] resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <button className="mt-6 px-6 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition">
            Submit Leave Request
          </button>
        </section>

        {/* Feedback Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="text-blue-600" size={24} />
            <h2 className="text-2xl font-semibold text-gray-800">
              Manager Feedback
            </h2>
          </div>

          <div className="space-y-4">
            {feedbacks.map((f) => (
              <p
                key={f.id}
                className="text-gray-700 text-base leading-relaxed bg-gradient-to-r from-blue-50 to-transparent py-3 px-4 rounded-md border-l-4 border-blue-400"
              >
                💬 {f.text}
              </p>
            ))}
          </div>
        </section>

        {/* Work From Home Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Home className="text-green-600" size={24} />
            <h2 className="text-2xl font-semibold text-gray-800">
              Work From Home Mode
            </h2>
          </div>

          <p className="text-gray-600 mb-4">
            Toggle WFH mode and upload proof of your work or location.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={() => setIsWFH(!isWFH)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                isWFH
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-gray-200 text-gray-600 border border-gray-300"
              }`}
            >
              {isWFH ? "WFH Active" : "WFH Inactive"}
            </button>

            <label className="flex items-center gap-2 text-gray-700 text-sm cursor-pointer">
              <Upload className="text-green-600" size={18} />
              <input type="file" className="hidden" />
              <span className="underline hover:text-green-700">
                Upload Proof
              </span>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}










