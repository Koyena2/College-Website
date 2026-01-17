export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* PAGE HEADER */}
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Contact Us
        </h1>
        <p className="text-gray-700 mb-12 max-w-3xl">
          Get in touch with Techno Engineering College Banipur for admissions,
          academics, placements, and other official inquiries.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* CAMPUS ADDRESS */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              Campus Address
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Banipur College Road, Habra, <br />
              North 24 Parganas – 743233, <br />
              West Bengal
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Helpline:</strong> 9073108461, 9239939039
            </p>
            <a
              href="https://tecb.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-medium hover:underline"
            >
              Visit Official Website
            </a>
          </div>

          {/* CORPORATE ADDRESS */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              Corporate Address
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              EM 4/1, Sector-V, <br />
              Salt Lake, Kolkata – 700091, <br />
              West Bengal
            </p>
            <a
              href="https://youtu.be/rJ1zgu1x2zE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-medium hover:underline"
            >
              Watch Campus Video
            </a>
          </div>

          {/* MAKAUT ADDRESS */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              MAKAUT Address
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              NH-12 (Old NH-34), <br />
              Simhat, Haringhata, <br />
              Nadia – 741249, <br />
              West Bengal
            </p>
            <a
              href="https://www.makautwb.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-medium hover:underline"
            >
              Visit MAKAUT Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
