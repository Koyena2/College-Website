"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleAdmissionClick = () => {
    const role = localStorage.getItem("userRole");

    console.log("Current role:", role);

    if (role === "Viewer") {
      router.push("/admission-info");
    } else {
      router.push("/admissions");
    }
  };

  return (
    <div className="min-h-screen w-full relative">
      {/* Hero / background image */}
      <div
        className="relative w-full h-screen"
        style={{
          backgroundImage: "url('/Backgroundimage.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* BUTTONS */}
        <div
          style={{ display: "flex", flexDirection: "row", gap: "16px" }}
          className="absolute left-10 top-1/2 -translate-y-1/2"
        >
          {/* About TECB */}
          <button
            onClick={() => router.push("/about")}
            className="
              px-8 py-3
              bg-orange-500
              text-white font-semibold
              rounded-full
              shadow-lg
              hover:bg-orange-600
              hover:shadow-xl
              transition-all
              text-center
              w-fit
            "
          >
            About TECB
          </button>

          {/* Admission Enquire */}
          <button
            onClick={handleAdmissionClick}
            className="
              px-8 py-3
              bg-gradient-to-r from-blue-900 to-blue-700
              text-white font-semibold
              rounded-full
              shadow-lg
              hover:from-blue-800 hover:to-blue-600
              hover:shadow-xl
              transition-all
              active:scale-95
              text-center
              w-fit
            "
          >
            Admission Enquire
          </button>
        </div>
      </div>
    </div>
  );
}
