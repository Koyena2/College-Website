"use client";

import { useState } from "react";

export default function CoursesPage() {
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  const toggleCourse = (course: string) => {
    setActiveCourse(activeCourse === course ? null : course);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* PAGE TITLE */}
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Our Courses
        </h1>
        <p className="text-gray-700 mb-10 max-w-3xl">
          Techno Engineering College Banipur offers a wide range of
          undergraduate and professional programs designed to build
          strong technical, analytical, and managerial skills.
        </p>

        {/* UNDERGRADUATE PROGRAMS */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Undergraduate B.Tech Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "B.Tech – Computer Science & Engineering (CSE)",
                desc: "Focuses on programming, data structures, algorithms, operating systems, and software development, preparing students for IT and software industries.",
              },
              {
                title:
                  "B.Tech – CSE (Artificial Intelligence & Machine Learning)",
                desc: "Emphasizes artificial intelligence, machine learning, data science, and intelligent systems for future-ready AI careers.",
              },
              {
                title:
                  "B.Tech – Electronics & Communication Engineering (ECE)",
                desc: "Covers communication systems, signal processing, VLSI, embedded systems, and electronics for telecom and electronics sectors.",
              },
              {
                title:
                  "B.Tech – Electrical & Electronics Engineering (EEE)",
                desc: "Includes power systems, electrical machines, control systems, and renewable energy technologies.",
              },
              {
                title: "B.Tech – Mechanical Engineering (ME)",
                desc: "Deals with design, manufacturing, thermal engineering, and mechanics for core engineering and manufacturing roles.",
              },
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
                onClick={() => toggleCourse(course.title)}
              >
                <h3 className="text-lg font-semibold text-blue-900">
                  {course.title}
                </h3>

                {activeCourse === course.title && (
                  <p className="text-gray-700 mt-3 text-sm leading-relaxed">
                    {course.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* OTHER PROGRAMS */}
        <section>
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Other Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            {[
              {
                title: "Bachelor of Business Administration (BBA)",
                desc: "Develops leadership, managerial, and entrepreneurial skills through finance, marketing, HR, and business strategy.",
              },
              {
                title: "Bachelor of Computer Applications (BCA)",
                desc: "Focuses on programming, databases, software development, and IT fundamentals for software and IT careers.",
              },
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
                onClick={() => toggleCourse(course.title)}
              >
                <h3 className="text-lg font-semibold text-blue-900">
                  {course.title}
                </h3>

                {activeCourse === course.title && (
                  <p className="text-gray-700 mt-3 text-sm leading-relaxed">
                    {course.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
