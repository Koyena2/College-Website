export default function PlacementsPage() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* PAGE HEADER */}
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Placements
        </h1>
        <p className="text-gray-700 mb-12 max-w-3xl">
          Techno Engineering College Banipur focuses on providing strong
          placement support to students through training, industry
          exposure, and collaboration with leading recruiters.
        </p>

        {/* KEY PLACEMENT STATISTICS */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Key Placement Statistics (Approximate)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600 text-sm">Placement Percentage</p>
              <h3 className="text-xl font-bold text-blue-900 mt-2">
                60–70%
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600 text-sm">Average Package</p>
              <h3 className="text-xl font-bold text-blue-900 mt-2">
                ₹3.5 – ₹5 LPA
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600 text-sm">Highest Package</p>
              <h3 className="text-xl font-bold text-blue-900 mt-2">
                Up to ₹12 LPA
              </h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-600 text-sm">Lowest Package</p>
              <h3 className="text-xl font-bold text-blue-900 mt-2">
                ₹2.85 – ₹4 LPA
              </h3>
            </div>
          </div>
        </section>

        {/* TOP RECRUITERS */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Top Recruiting Companies
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "TCS",
              "Cognizant",
              "Wipro",
              "Capgemini",
              "Accenture",
              "Ola",
              "Paytm",
              "Infosys",
              "IBM",
              "Amazon (AWS)",
            ].map((company, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow text-center font-medium text-blue-900"
              >
                {company}
              </div>
            ))}
          </div>
        </section>

        {/* PLACEMENT SUPPORT */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Placement Support
          </h2>

          <ul className="list-disc list-inside text-gray-700 space-y-3 max-w-4xl">
            <li>
              The college has a dedicated <strong>Training & Placement Cell</strong>.
            </li>
            <li>
              Regular training sessions and workshops are conducted for
              interview preparation.
            </li>
            <li>
              Placement support is provided through the centralized placement
              cell of the <strong>Techno India Group</strong>.
            </li>
          </ul>
        </section>

        {/* ROLES OFFERED */}
        <section>
          <h2 className="text-2xl font-semibold text-blue-800 mb-6">
            Roles Offered
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
            {[
              "Software Developer",
              "System Engineer Associate",
              "Data Analyst",
            ].map((role, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow text-center text-blue-900 font-semibold"
              >
                {role}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
