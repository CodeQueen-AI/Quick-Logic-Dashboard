



"use client";

import { useState } from "react";
import { Poppins } from "next/font/google";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  Clock,
  Award,
  CalendarDays,
} from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function ReportsHistory() {
  const [attendance] = useState([
    { month: "Jan", workingDays: 22, late: 2, early: 1 },
    { month: "Feb", workingDays: 20, late: 1, early: 2 },
    { month: "Mar", workingDays: 23, late: 3, early: 0 },
    { month: "Apr", workingDays: 21, late: 2, early: 1 },
  ]);

  const [tasks] = useState([
    { week: "Week 1", completed: 8, pending: 2 },
    { week: "Week 2", completed: 7, pending: 3 },
    { week: "Week 3", completed: 9, pending: 1 },
    { week: "Week 4", completed: 10, pending: 0 },
  ]);

  const recentReports = [
    { id: 1, title: "March Performance Summary", date: "2025-03-30", type: "PDF" },
    { id: 2, title: "February Attendance Report", date: "2025-02-28", type: "Excel" },
    { id: 3, title: "Weekly Task Log", date: "2025-04-07", type: "PDF" },
  ];

  const handleDownload = (type: string) => {
    alert(`📁 ${type} summary exported successfully!`);
  };

  return (
    <div
      className={`${poppins.className} min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100 p-10`}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-1 flex items-center gap-2">
            📊 Reports & History
          </h1>
          <p className="text-gray-500">
            Visualize your performance analytics, attendance, and export reports easily.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-blue-600" />
              <h3 className="font-semibold text-gray-800">Overall Performance</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600">92%</p>
            <p className="text-sm text-gray-500">Based on tasks & punctuality</p>
          </div>

          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="text-yellow-600" />
              <h3 className="font-semibold text-gray-800">Average Attendance</h3>
            </div>
            <p className="text-3xl font-bold text-yellow-600">96%</p>
            <p className="text-sm text-gray-500">On-time check-ins this month</p>
          </div>

          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <Award className="text-green-600" />
              <h3 className="font-semibold text-gray-800">Tasks Completed</h3>
            </div>
            <p className="text-3xl font-bold text-green-600">87%</p>
            <p className="text-sm text-gray-500">Of total assigned tasks</p>
          </div>
        </div>

        {/* Attendance Chart */}
        <section className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CalendarDays className="text-indigo-600" /> Attendance Overview
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="workingDays" fill="#3B82F6" name="Working Days" />
              <Bar dataKey="late" fill="#FACC15" name="Late Check-ins" />
              <Bar dataKey="early" fill="#EF4444" name="Early Check-outs" />
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* Task Trend Chart */}
        <section className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            📈 Task Completion Trends
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tasks}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="#22C55E"
                name="Completed Tasks"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="pending"
                stroke="#F87171"
                name="Pending Tasks"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        {/* Recent Reports */}
        <section className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">🗂️ Recent Reports</h2>

          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-gray-800 border-b">
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Date</th>
                <th className="py-2">Type</th>
                <th className="py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map((r) => (
                <tr
                  key={r.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-2">{r.title}</td>
                  <td className="py-2">{r.date}</td>
                  <td className="py-2">{r.type}</td>
                  <td className="py-2 text-center">
                    <button
                      onClick={() => handleDownload(r.type)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      <Download size={16} className="inline mr-1" /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Export Options */}
        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Export full report as PDF or Excel</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => handleDownload("PDF")}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <FileText size={18} /> Export PDF
            </button>
            <button
              onClick={() => handleDownload("Excel")}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <FileSpreadsheet size={18} /> Export Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
