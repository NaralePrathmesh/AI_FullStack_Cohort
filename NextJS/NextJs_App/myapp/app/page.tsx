
"use client";

import { useState } from "react";

export default function Home() {
  const [connected, setConnected] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 py-3 shadow">
        <h1 className="text-3xl font-bold text-blue-700">LinkedIn</h1>

        <div className="hidden gap-8 text-sm font-medium md:flex">
          <span>🏠 Home</span>
          <span>👥 My Network</span>
          <span>💼 Jobs</span>
          <span>💬 Messaging</span>
          <span>🔔 Notifications</span>
        </div>

        <img
          src="https://i.pravatar.cc/150?img=12"
          className="h-10 w-10 rounded-full"
          alt="Profile"
        />
      </nav>

      {/* Main */}
      <main className="mx-auto grid max-w-6xl gap-5 p-5 lg:grid-cols-3">

        {/* Left Profile */}
        <section className="space-y-5 lg:col-span-2">

          {/* Profile Card */}
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

            <div className="h-52 bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400" />

            <div className="px-6 pb-6">

              <img
                src="https://i.pravatar.cc/150?img=12"
                className="-mt-16 h-32 w-32 rounded-full border-4 border-white object-cover"
                alt="Profile"
              />

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row">

                <div>
                  <h1 className="text-2xl font-bold">
                    Prathmesh Narale
                  </h1>

                  <p className="mt-1 text-gray-700">
                    AI Full Stack Developer | React.js | Next.js |
                    Python | Generative AI
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Pune, Maharashtra, India
                  </p>

                  <p className="mt-2 text-sm font-semibold text-blue-700">
                    500+ connections
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setConnected(!connected)}
                    className="rounded-full bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
                  >
                    {connected ? "Connected ✓" : "Connect"}
                  </button>

                  <button className="rounded-full border border-blue-700 px-5 py-2 font-semibold text-blue-700 hover:bg-blue-50">
                    Message
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* About */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold">About</h2>

            <p className="leading-7 text-gray-700">
              I am a passionate AI Full Stack Developer with a
              Masters in Computer Applications.

              <br /><br />

              I have experience working with React.js, Next.js,
              Node.js, Express.js, Python, JavaScript and SQL.

              <br /><br />

              I am interested in Generative AI, Large Language
              Models, AI Agents and building modern web applications.
            </p>
          </div>

          {/* Experience */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold">Experience</h2>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
                💻
              </div>

              <div>
                <h3 className="font-bold">AI Engineer Intern</h3>
                <p className="text-sm text-gray-600">
                  Cloud Infotech IT Hub
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  July 2026
                </p>
                <p className="mt-3 text-sm text-gray-700">
                  Working on AI engineering and development projects.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold">Education</h2>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
                🎓
              </div>

              <div>
                <h3 className="font-bold">
                  Dr. D. Y. Patil Institute of Management and Research
                </h3>
                <p className="text-sm text-gray-600">
                  in Computer Applications
                </p>
                <p className="text-sm text-gray-500">
                  2023 - 2025
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {[
                "React.js",
                "Next.js",
                "JavaScript",
                "TypeScript",
                "Python",
                "Node.js",
                "Express.js",
                "SQL",
                "Generative AI",
                "Prompt Engineering",
                "AI Agents",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </section>

        {/* Right Sidebar */}
        <aside className="space-y-5">

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold">Profile Language</h2>
            <p className="text-sm text-gray-600">English</p>

            <hr className="my-4" />

            <h2 className="mb-3 font-bold">Public Profile</h2>
            <p className="break-all text-sm text-blue-700">
              linkedin.com/in/prathmesh-narale
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold">People you may know</h2>

            {["Rahul Sharma", "Priya Patil", "Amit Kumar"].map(
              (person, index) => (
                <div
                  key={person}
                  className="mb-5 flex items-center gap-3"
                >
                  <img
                    src={`https://i.pravatar.cc/150?img=${20 + index}`}
                    className="h-11 w-11 rounded-full"
                    alt={person}
                  />

                  <div>
                    <h3 className="text-sm font-semibold">
                      {person}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Developer
                    </p>
                    <button className="mt-1 rounded-full border border-blue-600 px-3 py-1 text-xs font-semibold text-blue-700">
                      Connect
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

        </aside>
      </main>
    </div>
  );
}
