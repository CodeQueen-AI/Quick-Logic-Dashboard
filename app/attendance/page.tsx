
"use client";

import { useEffect } from "react";
import Head from "next/head";

export default function AttendancePage() {
  useEffect(() => {
    document.body.style.fontFamily = "'Poppins', sans-serif";
  }, []);

  const stats = [
    { label: "Today", value: "3.45 / 8 hrs", color: "bg-blue-400", width: "40%" },
    { label: "This Week", value: "28 / 40 hrs", color: "bg-green-400", width: "70%" },
    { label: "This Month", value: "90 / 160 hrs", color: "bg-orange-400", width: "55%" },
    { label: "Remaining", value: "90 hrs", color: "bg-purple-400", width: "55%" },
    { label: "Overtime", value: "5 hrs", color: "bg-yellow-400", width: "30%" },
  ];

  const todayActivity = [
    { type: "Punch In", time: "10:00 AM" },
    { type: "Punch Out", time: "11:00 AM" },
    { type: "Punch In", time: "11:30 AM" },
    { type: "Punch Out", time: "01:30 PM" },
    { type: "Punch In", time: "02:30 PM" },
    { type: "Punch Out", time: "07:00 PM" },
  ];

  const attendanceList = [
    { date: "19 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "2 hrs" },
    { date: "20 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "0 hrs" },
    { date: "21 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "0 hrs" },
    { date: "22 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "1 hr" },
    { date: "23 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "3 hrs" },
    { date: "24 Feb 2019", in: "10 AM", out: "7 PM", production: "9 hrs", break: "1 hr", overtime: "0 hrs" },
  ];

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Timesheet */}
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-gray-700 text-sm">Timesheet</h2>
              <span className="text-xs text-gray-400">11 Mar 2019</span>
            </div>

            <div className="flex flex-col items-center mt-6">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 36 36" className="w-full h-full">
                  <path
                    d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831A15.9155 15.9155 0 1 0 18 2.0845"
                    fill="#f1f5f9"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="transparent"
                    stroke="#60a5fa"
                    strokeWidth="3"
                    strokeDasharray="60 40"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col justify-center items-center">
                  <span className="text-xl font-semibold text-gray-700">
                    3.45 hrs
                  </span>
                  <span className="text-xs text-gray-400">Worked</span>
                </div>
              </div>

              <button className="mt-5 bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2 rounded-lg shadow">
                Punch Out
              </button>

              <div className="flex justify-between w-full mt-6 text-sm">
                <div className="flex flex-col items-center">
                  <span className="text-gray-500">Break</span>
                  <span className="font-medium text-gray-700">1.21 hrs</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-gray-500">Overtime</span>
                  <span className="font-medium text-gray-700">3 hrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold text-gray-700 text-sm mb-5">
              Statistics
            </h2>
            <div className="space-y-4">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{s.label}</span>
                    <span className="text-gray-600 font-medium">{s.value}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-2 ${s.color}`}
                      style={{ width: s.width }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today Activity */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold text-gray-700 text-sm mb-5">
              Today Activity
            </h2>
            <div className="space-y-3 text-sm">
              {todayActivity.map((a, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        a.type === "Punch In" ? "bg-green-400" : "bg-rose-400"
                      }`}
                    ></span>
                    <span className="text-gray-700 font-medium">{a.type}</span>
                  </div>
                  <span className="text-gray-500">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attendance List + Daily Records */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Attendance List */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold text-gray-700 text-sm mb-4">
              Attendance List
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-500 text-xs border-b">
                    <th className="py-2 text-left">S.No</th>
                    <th className="py-2 text-left">Date</th>
                    <th className="py-2 text-left">Punch In</th>
                    <th className="py-2 text-left">Punch Out</th>
                    <th className="py-2 text-left">Production</th>
                    <th className="py-2 text-left">Break</th>
                    <th className="py-2 text-left">Overtime</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceList.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3">{i + 1}</td>
                      <td className="py-3">{row.date}</td>
                      <td className="py-3">{row.in}</td>
                      <td className="py-3">{row.out}</td>
                      <td className="py-3">{row.production}</td>
                      <td className="py-3">{row.break}</td>
                      <td className="py-3">{row.overtime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Daily Records */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="font-semibold text-gray-700 text-sm mb-5">
              Daily Records
            </h2>
            <div className="flex items-end justify-between h-48">
              {[7, 12, 6, 14, 8, 10, 12].map((val, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className="w-6 bg-gradient-to-t from-blue-400 to-green-300 rounded-t-lg"
                    style={{ height: `${val * 10}px` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{`0${i + 1}`}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
