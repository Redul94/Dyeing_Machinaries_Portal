import Link from "next/link";
import teamMembers from "@/data/team.json";

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#111111] border-b-4 border-[#d4af37] text-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Information Technology Department
            </h1>
            <p className="text-gray-300 mt-1">
              Meet Our IT Team
            </p>
          </div>

          <Link
            href="/"
            className="bg-[#d4af37] text-black px-4 py-2 rounded font-semibold hover:bg-[#b99625]"
          >
            Back to Portal
          </Link>
        </div>
      </header>

      {/* Team Members */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-full h-96 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-800">
                  {member.name}
                </h2>

                <p className="text-[#8a6d00] font-semibold mt-1">
                  {member.designation}
                </p>

                <div className="mt-4 text-sm text-gray-600 space-y-2">
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href={`mailto:${member.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {member.email}
                    </a>
                  </p>

                  <p>
                    <strong>Phone:</strong> {member.phone}
                  </p>

                  {/* <p>
                    <strong>Extension:</strong> {member.extension}
                  </p>

                  <p>
                    <strong>Office:</strong> {member.location}
                  </p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}