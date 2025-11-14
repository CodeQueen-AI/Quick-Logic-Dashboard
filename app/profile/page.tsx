"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Pencil } from "lucide-react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [userImage, setUserImage] = useState<string | null>(null);

  // Editable fields
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("johndoe@example.com");
  const [role, setRole] = useState("Frontend Developer");
  const [workMode, setWorkMode] = useState("Remote");
  const [aboutText, setAboutText] = useState("Add a short description about yourself.");
  const [phoneNumber, setPhoneNumber] = useState("123-456-7890");
  const [nationality, setNationality] = useState("Pakistani");
  const [marriedLife, setMarriedLife] = useState("Single");
  const [employmentType, setEmploymentType] = useState("Full-time");
  const [dob, setDob] = useState("1990-01-01");
  const [lastLoginDevice, setLastLoginDevice] = useState("Chrome on Windows 10");
  const [lastLoginDateTime, setLastLoginDateTime] = useState("13/10/2025, 17:11:00");
  const [socialProfiles, setSocialProfiles] = useState("LinkedIn, GitHub");
  const [skills, setSkills] = useState("JavaScript, TypeScript, React");
  const [mood, setMood] = useState<string | null>(null);
  const [joinDate] = useState(new Date().toLocaleDateString());
  const [editingField, setEditingField] = useState<string | null>(null);

  // Handle profile image upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUserImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const imageToShow = userImage || "/Profile Img.jpg";

  // Editable field component
  const EditableBox = ({
    label,
    value,
    setter,
    fieldKey,
    type = "text",
  }: {
    label: string;
    value: string;
    setter: (val: string) => void;
    fieldKey: string;
    type?: string;
  }) => (
    <div className="w-full relative group mt-2">
      <h4 className="text-xs font-semibold text-black tracking-wider uppercase">{label}</h4>
      {editingField === fieldKey ? (
        type === "textarea" ? (
          <textarea
            value={value}
            onChange={(e) => setter(e.target.value)}
            onBlur={() => setEditingField(null)}
            autoFocus
            rows={2}
            className="w-full text-sm text-gray-700 mt-1 focus:outline-none border border-gray-300 rounded-md p-2 resize-none"
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => setter(e.target.value)}
            onBlur={() => setEditingField(null)}
            autoFocus
            className="w-full text-sm text-gray-700 mt-1 focus:outline-none border border-gray-300 rounded-md p-2"
          />
        )
      ) : (
        <p className="text-sm text-gray-700 mt-1">{value}</p>
      )}
      <button
        onClick={() => setEditingField(fieldKey)}
        className="absolute top-0 right-0 text-gray-500 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition cursor-pointer"
      >
        <Pencil size={16} />
      </button>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col items-start px-4 py-6 ${poppins.className}`}>
      <div className="flex space-x-6 w-full">
        {/* Left Column */}
        <div className="flex flex-col items-start">
          {/* Profile Card */}
          <div className="flex flex-col items-center p-6 w-72 border border-gray-200 -mt-7">
            <div className="relative group">
              <Image
                src={imageToShow}
                alt="User Profile Image"
                width={200}
                height={200}
                className="rounded-full border-2 border-blue-700 object-cover cursor-pointer"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 shadow-md cursor-pointer"
              >
                <Pencil size={16} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            {/* Editable Info */}
            <h3 className="mt-4 text-lg font-semibold text-gray-800">{name}</h3>
            <p className="text-sm text-gray-600 mt-1">{email}</p>

            {/* Editable Role Badge */}
            <div className="mt-3 relative group w-full flex justify-center">
              {editingField === "role" ? (
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="text-sm text-blue-700 px-3 py-1 rounded-full border border-blue-300 shadow-sm focus:outline-none"
                />
              ) : (
                <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full shadow-sm border border-blue-300 cursor-pointer">
                  {role}
                </span>
              )}
              <button
                onClick={() => setEditingField("role")}
                className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-blue-600 transition"
              >
                <Pencil size={16} />
              </button>
            </div>

            <EditableBox label="Work Mode" value={workMode} setter={setWorkMode} fieldKey="workMode" />
            <div className="mt-4 w-full max-w-xs">
              <h4 className="text-sm font-semibold text-black tracking-wider">Joining Date</h4>
              <div className="mt-1 px-3 py-2 w-full">
                <span className="text-sm text-gray-700">{joinDate}</span>
              </div>
            </div>
          </div>

          {/* Mood Tracker Box */}
          <div className="flex flex-col items-start mt-6 p-6 w-72 border border-gray-200">
            <h4 className="text-xs font-semibold text-black tracking-wider mb-2">Today's Mood</h4>
            <div className="flex space-x-3">
              {["😄", "😊", "😐", "😞", "🤩"].map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => setMood(emoji)}
                  className={`text-2xl transition transform hover:scale-125 ${mood === emoji ? "scale-125" : ""}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            {mood && <p className="text-sm text-gray-600 mt-2">Selected Mood: {mood}</p>}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-start w-[500px]">
          {/* About Box */}
          <div className="flex flex-col p-6 border border-gray-200 w-full">
            <EditableBox label="About" value={aboutText} setter={setAboutText} fieldKey="about" type="textarea" />
            <EditableBox label="Phone Number" value={phoneNumber} setter={setPhoneNumber} fieldKey="phone" />
            <EditableBox label="Nationality" value={nationality} setter={setNationality} fieldKey="nationality" />
            <EditableBox label="Employment Type" value={employmentType} setter={setEmploymentType} fieldKey="employment" />
            <EditableBox label="Date of Birth" value={dob} setter={setDob} fieldKey="dob" type="date" />
            <EditableBox label="Skills / Expertise" value={skills} setter={setSkills} fieldKey="skills" type="textarea" />
          </div>

          {/* Other Info Box */}
          <div className="flex flex-col p-6 border border-gray-200 w-full mt-6">
            <EditableBox label="Married Life" value={marriedLife} setter={setMarriedLife} fieldKey="married" />
            <EditableBox label="Last Login Device / IP" value={lastLoginDevice} setter={setLastLoginDevice} fieldKey="lastDevice" />
            <EditableBox label="Last Login Date / Time" value={lastLoginDateTime} setter={setLastLoginDateTime} fieldKey="lastDate" />
            <EditableBox label="Social Profiles" value={socialProfiles} setter={setSocialProfiles} fieldKey="social" />
          </div>
        </div>
      </div>
    </div>
  );
}














