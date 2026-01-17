export default function AboutPage(){
    return (
        <div className="min-h-screen bg-gray-100 px-6 py-16">
          <div className="max-w-5xl mx-auto bg-white p-10 rounded-xl shadow">

            {/* About US */}
            <h1 className="text-4xl font-bold text-blue-900 mb-8">
                About US
            </h1>

            {/* VISION */}
            <section className="mb-10">
                <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                    VISION
                </h2>
                <p className="text-blue-700 leading-relaxed">
                    To emerge as a centre of excellence by producing technically sound
                    and ethically strong engineers who will be adaptive, accommodative,
                    innovative and cooperative by nature coupled with leadership
                    quality in order to serve the industry as an effective resource,
                    encouraging them to go for higher study and also motivating them
                    to become successful entrepreneurs for generating employment to
                    serve the society and the nation in ultimate.
                </p>
            </section>

            {/* MISSION */}
            <section>
                <h2 className="text-2xl font-semibold text-blue-700 mb-4">
                    MISSION
                </h2>

                <ul className="list-disc list-inside text-blue-700 space-y-4">
                    <li>
              <strong>M1.</strong> To create an environment conducive to the
              development of innovative ideas, entrepreneurship and human
              values along with the emergence of highly skilled engineers and
              future leaders.
            </li>

            <li>
              <strong>M2.</strong> To impart knowledge and training in modern,
              creative ways, compatible with industry and society at large,
              to address socio-economic challenges from local to national
              levels.
            </li>

            <li>
              <strong>M3.</strong> To collaborate with academic and scientific
              institutions all around the world to improve the academic and
              research environment in order to nurture creative minds and
              talents.
            </li>
           </ul>
          </section>
         </div>
        </div>
    );
}