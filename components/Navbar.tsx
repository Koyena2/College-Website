"use client";

import { useState } from "react";
import Link from "next/link";

type Role = "Admin" | "Students" | "Viewer" | null;

export default function Navbar() {
  const [role, setRole] = useState<Role>(null);
  const [open, setOpen] = useState(false);

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    localStorage.setItem("userRole", selectedRole ?? "");
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-[1000]">
      <div className="w-full flex items-center px-6 py-2">
        
        {/* LEFT MOST: LOGO + NAME */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.jpg"
            alt="College Logo"
            className="h-8 w-auto"
          />
          <span className="text-blue-900 font-semibold text-base whitespace-nowrap">
            Techno Engineering College Banipur
          </span>
        </div>

        {/* RIGHT SECTION: NAV LINKS + PROFILE */}
        <div className="ml-auto flex items-center gap-6 relative">
          
          {/* NAV LINKS (beside profile) */}
          {role && (
            <div className="flex items-center gap-6 text-blue-900 font-semibold text-base">
              <Link href="/" className="hover:text-blue-700">
                Home
              </Link>
              <Link href="/about" className="hover:text-blue-700">
                About
              </Link>

              {role === "Admin" && (
                <Link href="/dashboard" className="hover:text-blue-700">
                  Dashboard
                </Link>
              )}

              <Link href="/courses" className="hover:text-blue-700">
                Courses
              </Link>
              <Link href="/events" className="hover:text-blue-700">
                Events
              </Link>
              <Link href="/placements" className="hover:text-blue-700">
                Placements
              </Link>
              <Link href="/contact" className="hover:text-blue-700">
                Contact
              </Link>
            </div>
          )}

          {/* PROFILE CIRCLE */}
          <div
            className="h-10 w-10 rounded-full bg-blue-900 text-white flex items-center justify-center cursor-pointer select-none"
            onClick={() => setOpen(!open)}
          >
            {role ? role.charAt(0) : "U"}
          </div>

          {/* ROLE DROPDOWN */}
          {open && (
            <div className="absolute right-0 top-12 w-40 bg-white border rounded-lg shadow-lg z-[1100]">
              <button
                onClick={() => handleRoleSelect("Admin")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100"
              >
                Admin
              </button>
              <button
                onClick={() => handleRoleSelect("Students")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100"
              >
                Students
              </button>
              <button
                onClick={() => handleRoleSelect("Viewer")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100"
              >
                Viewer
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
