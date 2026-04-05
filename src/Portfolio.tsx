import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white font-sans">

      {/* HEADER */}
      <header className="bg-black/40 backdrop-blur sticky top-0 z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Shahaji Kokane
          </h1>

          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-purple-400">Skills</a>
            <a href="#experience" className="hover:text-pink-400">Experience</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </nav>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-4 space-y-3 bg-black/70">
            <a href="#about" className="block">About</a>
            <a href="#skills" className="block">Skills</a>
            <a href="#experience" className="block">Experience</a>
            <a href="#projects" className="block">Projects</a>
            <a href="#contact" className="block">Contact</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="text-center py-20 md:py-28 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl"></div>

        <motion.img
          src="https://avatars.githubusercontent.com/u/1?v=4"
          alt="profile"
          className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto mb-6 border-4 border-purple-500"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />

        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Shahaji
          </span>{" "}
          👋
        </h2>

        <p className="text-sm md:text-lg text-gray-300">
          🚀 Full Stack Developer | React | Java | Spring Boot
        </p>

        <p className="max-w-xl mx-auto mt-4 text-gray-400 text-sm md:text-base">
          Building scalable web applications, optimizing performance, and delivering clean UI with strong backend systems.
        </p>

        <div className="mt-6 flex flex-col md:flex-row justify-center gap-4">
          <a
            href="/resume.pdf"
            className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 rounded-xl hover:scale-105 transition"
          >
            Download Resume
          </a>
          <a
            href="https://github.com/Developershaha"
            target="_blank"
            className="border border-gray-600 px-6 py-2 rounded-xl hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "3+", label: "Years Experience" },
            { value: "10+", label: "Projects Built" },
            { value: "40%", label: "Performance Boost" },
            { value: "60%", label: "API Optimization" },
          ].map((item) => (
            <div className="bg-black/40 border border-gray-800 p-4 rounded-xl text-center">
              <h4 className="text-xl md:text-2xl font-bold text-blue-400">{item.value}</h4>
              <p className="text-gray-400 text-xs md:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto py-12 px-4">
        <h3 className="text-2xl md:text-3xl font-semibold mb-4">About Me</h3>
        <p className="text-gray-300 leading-relaxed text-sm md:text-base">
          Full Stack Developer with 3+ years of experience building scalable and high-performance applications using React.js, Java, and Spring Boot. 
          Strong expertise in UI development, REST APIs, and performance optimization.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-12 px-4 bg-black/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-semibold mb-6">Tech Stack</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              "React.js","JavaScript","TypeScript","Redux Toolkit",
              "Spring Boot","Java","MySQL","Docker",
              "AWS","Git","Axios","REST APIs"
            ].map((skill) => (
              <div className="bg-black/40 border border-gray-700 p-3 rounded-lg text-center hover:scale-105 transition">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-5xl mx-auto py-12 px-4">
        <h3 className="text-2xl md:text-3xl font-semibold mb-6">Experience</h3>

        <div className="bg-black/40 p-6 rounded-xl border border-gray-700">
          <h4 className="text-lg md:text-xl font-bold">Software Engineer - Riomed</h4>
          <p className="text-gray-400 text-sm">May 2023 - Present | Pune</p>

          <ul className="list-disc pl-5 mt-4 text-gray-300 text-sm md:text-base space-y-2">
            <li>Improved performance by 40% using optimization techniques</li>
            <li>Reduced API calls by 60% using caching and debouncing</li>
            <li>Built scalable UI using React & Material UI</li>
            <li>Developed REST APIs using Spring Boot</li>
            <li>Implemented JWT & OAuth authentication</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-12 px-4 bg-black/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-semibold mb-6">Projects</h3>

          <div className="grid md:grid-cols-2 gap-4">

            <div className="bg-black/40 p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
              <h4 className="font-bold text-lg text-blue-400">StreamTube</h4>
              <p className="text-sm mt-2 text-gray-300">
                YouTube-like app with live chat, debounced search, and Redux caching.
              </p>
              <div className="mt-3 flex gap-3 text-sm">
                <a href="#" className="text-blue-400">Live</a>
                <a href="https://github.com/Developershaha" target="_blank" className="text-gray-400">GitHub</a>
              </div>
            </div>

            <div className="bg-black/40 p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
              <h4 className="font-bold text-lg text-purple-400">MovieWatchlist</h4>
              <p className="text-sm mt-2 text-gray-300">
                Firebase-based movie app with authentication and watchlist features.
              </p>
              <div className="mt-3 flex gap-3 text-sm">
                <a href="#" className="text-blue-400">Live</a>
                <a href="https://github.com/Developershaha" target="_blank" className="text-gray-400">GitHub</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="text-center py-12 px-4">
        <h3 className="text-2xl md:text-3xl font-semibold mb-4">Contact</h3>

        <p>
          📧 <a href="mailto:shahaji.kokane.dev@gmail.com" className="text-blue-400">shahaji.kokane.dev@gmail.com</a>
        </p>

        <p className="mt-2">
          🔗 <a href="https://linkedin.com/in/shahaji-kokane" target="_blank" className="text-purple-400">
            LinkedIn Profile
          </a>
        </p>

        <p className="mt-2">
          💻 <a href="https://github.com/Developershaha" target="_blank" className="text-blue-400">
            GitHub Profile
          </a>
        </p>

        <p className="mt-2">📱 +91 9049654647</p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Shahaji Kokane
      </footer>
    </div>
  );
}