
"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import {
  FaFlag,
  FaPaperPlane,
  FaTasks,
  FaComments,
  FaCheckCircle,
} from "react-icons/fa";

export default function TasksPage() {
  useEffect(() => {
    document.body.style.fontFamily = "'Poppins', sans-serif";
  }, []);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Landing Page",
      priority: "High",
      progress: 80,
      status: "In Progress",
    },
    {
      id: 2,
      title: "Fix Login API",
      priority: "Medium",
      progress: 40,
      status: "In Progress",
    },
    {
      id: 3,
      title: "Add New Blog Section",
      priority: "Low",
      progress: 100,
      status: "Completed",
    },
  ]);

  const [messages, setMessages] = useState([
    { from: "admin", text: "Please update the homepage banner ASAP." },
    { from: "employee", text: "Sure, I’ll handle it today." },
    { from: "admin", text: "Thanks! Keep me posted." },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { from: "employee", text: newMessage }]);
    setNewMessage("");
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-gradient-to-r from-red-500 to-pink-500 text-white";
      case "Medium":
        return "bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-800";
      case "Low":
        return "bg-gradient-to-r from-green-400 to-emerald-500 text-white";
      default:
        return "bg-gray-300 text-gray-800";
    }
  };

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#eef2ff] px-6 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-gray-800 flex items-center gap-2">
            <FaTasks className="text-blue-500" /> Employee Task Board
          </h1>
          <p className="text-sm text-gray-500 mt-1">Dashboard / Tasks</p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Task Board Section */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-100 p-2 rounded-full">
                <FaCheckCircle className="text-blue-600" />
              </div>
              <h2 className="text-gray-700 font-semibold text-lg">
                Assigned Tasks
              </h2>
            </div>

            <div className="space-y-5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="p-5 rounded-xl bg-white shadow-sm hover:shadow-md transition border border-gray-100"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-gray-800 text-base">
                      {task.title}
                    </h3>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1 ${getPriorityColor(
                        task.priority
                      )}`}
                    >
                      <FaFlag className="text-xs" />
                      {task.priority}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-500">{task.status}</span>
                    <span className="text-gray-500">{task.progress}%</span>
                  </div>

                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div
                      className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-90 text-white text-sm px-4 py-1.5 rounded-md shadow"
                    >
                      Mark Completed
                    </button>
                    <button
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 text-white text-sm px-4 py-1.5 rounded-md shadow"
                    >
                      Update Progress
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Section */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-gray-100 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-purple-100 p-2 rounded-full">
                <FaComments className="text-purple-600" />
              </div>
              <h2 className="font-semibold text-gray-700 text-lg">
                Task Comments / Chat
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 mb-5 max-h-[420px] scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.from === "employee"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`px-4 py-2 rounded-2xl text-sm shadow-md max-w-[80%] ${
                      msg.from === "employee"
                        ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-br-none"
                        : "bg-gray-100 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Box */}
            <div className="flex items-center border border-gray-200 rounded-full px-3 py-2 bg-white">
              <input
                type="text"
                placeholder="Write a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
              <button
                onClick={sendMessage}
                className="text-blue-500 hover:text-blue-600"
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
