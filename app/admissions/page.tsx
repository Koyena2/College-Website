"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdmissionsPage() {
  const router = useRouter();

  // 🔒 BLOCK VIEWER ACCESS
  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role === "Viewer") {
      router.push("/admission-info");
    }
  }, [router]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    mobile: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const existing = JSON.parse(
      localStorage.getItem("admissions") || "[]"
    );

    const updated = [...existing, formData];

    localStorage.setItem("admissions", JSON.stringify(updated));

    alert("Application submitted successfully!");

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-lg">
        <h1 className="text-2xl font-bold text-blue-900 mb-6">
          Admission Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Student Name */}
          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Student Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Enter full name"
              className="w-full border border-gray-400 px-3 py-2 rounded
                         text-gray-900 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="example@gmail.com"
              className="w-full border border-gray-400 px-3 py-2 rounded
                         text-gray-900 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              onChange={handleChange}
              required
            />
          </div>

          {/* Course */}
          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Course Interested
            </label>
            <input
              name="course"
              type="text"
              placeholder="B.Tech CSE"
              className="w-full border border-gray-400 px-3 py-2 rounded
                         text-gray-900 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              onChange={handleChange}
              required
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Mobile Number
            </label>
            <input
              name="mobile"
              type="tel"
              placeholder="10-digit mobile number"
              className="w-full border border-gray-400 px-3 py-2 rounded
                         text-gray-900 placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded font-semibold
                       hover:bg-blue-800 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
