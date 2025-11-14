"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Poppins } from "next/font/google";
import { FileDown, FileSpreadsheet, TrendingUp, Clock, Target } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444"];

const taskData = [
  { month: "Jan", completed: 85, pending: 15 },
  { month: "Feb", completed: 90, pending: 10 },
  { month: "Mar", completed: 70, pending: 30 },
  { month: "Apr", completed: 95, pending: 5 },
  { month: "May", completed: 88, pending: 12 },
];

const punctualityData = [
  { day: "Mon", onTime: 90, late: 10 },
  { day: "Tue", onTime: 95, late: 5 },
  { day: "Wed", onTime: 80, late: 20 },
  { day: "Thu", onTime: 85, late: 15 },
  { day: "Fri", onTime: 92, late: 8 },
];

const performanceBreakdown = [
  { name: "Task Completion", value: 85 },
  { name: "Punctuality", value: 90 },
  { name: "Team Collaboration", value: 80 },
  { name: "Goal Achievement", value: 88 },
];

export default function PerformancePage() {
  const [performanceScore] = useState(87);

  const handleExportPDF = () => alert("📄 Performance Report exported as PDF!");
  const handleExportExcel = () => alert("📊 Performance Report exported as Excel!");

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-[#eef2ff] via-[#f9fafb] to-[#e0f2fe] py-10 px-8 ${poppins.className}`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <h1 className="text-4xl font-semibold text-gray-800 mb-2">Performance Management</h1>
          <p className="text-gray-500">
            Analyze employee productivity, punctuality & growth metrics.
          </p>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FileDown size={18} /> Export PDF
          </button>
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <FileSpreadsheet size={18} /> Export Excel
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <h3 className="text-sm opacity-80">Performance Score</h3>
            <p className="text-4xl font-bold mt-1">{performanceScore}%</p>
          </div>
          <TrendingUp size={42} className="opacity-80" />
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <h3 className="text-sm opacity-80">Task Completion</h3>
            <p className="text-4xl font-bold mt-1">92%</p>
          </div>
          <Target size={42} className="opacity-80" />
        </div>

        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <h3 className="text-sm opacity-80">Punctuality</h3>
            <p className="text-4xl font-bold mt-1">89%</p>
          </div>
          <Clock size={42} className="opacity-80" />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Completion */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Task Completion Rate</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={taskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#2563EB" name="Completed" />
              <Bar dataKey="pending" fill="#F59E0B" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Punctuality Trends */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Punctuality Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={punctualityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="onTime" stroke="#10B981" strokeWidth={3} />
              <Line type="monotone" dataKey="late" stroke="#EF4444" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Breakdown */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Performance Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={performanceBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                {performanceBreakdown.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 text-gray-500 text-sm">
        © {new Date().getFullYear()} • Employee Performance Analytics Dashboard
      </div>
    </div>
  );
}
