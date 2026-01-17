export default function EventsPage() {
  const events = [
    {
      title: "Faculty Development Programs",
      description:
        "Programs designed to enhance teaching skills, research capabilities, and professional growth of faculty members.",
      color: "bg-blue-100",
    },
    {
      title: "Smart India Hackathons",
      description:
        "National-level innovation competitions encouraging students to solve real-world problems using technology.",
      color: "bg-green-100",
    },
    {
      title: "Technical Conferences",
      description:
        "Academic conferences that provide platforms for knowledge sharing, research presentations, and technical discussions.",
      color: "bg-purple-100",
    },
    {
      title: "Cultural Activities",
      description:
        "Vibrant cultural events including dance, music, drama, and artistic performances to encourage creativity.",
      color: "bg-pink-100",
    },
    {
      title: "Seminars",
      description:
        "Expert-led sessions focusing on emerging technologies, career development, and industry trends.",
      color: "bg-yellow-100",
    },
    {
      title: "Webinars",
      description:
        "Online interactive sessions conducted by industry experts and academicians on diverse topics.",
      color: "bg-indigo-100",
    },
    {
      title: "Sports Events",
      description:
        "Inter-college and intra-college sports competitions promoting fitness, teamwork, and sportsmanship.",
      color: "bg-red-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* PAGE HEADER */}
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Events & Activities
        </h1>
        <p className="text-gray-700 mb-12 max-w-3xl">
          Techno Engineering College Banipur regularly organizes academic,
          technical, cultural, and sports events to foster holistic
          development of students and faculty.
        </p>

        {/* EVENTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className={`${event.color} p-6 rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1`}
            >
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                {event.title}
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
