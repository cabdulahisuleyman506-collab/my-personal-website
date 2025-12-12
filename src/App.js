import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">

      {/* HEADER */}
      <header className="w-full py-6 shadow bg-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4">
          <h1 className="text-2xl font-bold text-blue-600">Abdullah Suleiman</h1>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex space-x-6 text-lg font-medium">
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
          </nav>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden text-3xl font-bold text-blue-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE DROPDOWN */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-xl px-6 py-4 space-y-4 text-lg font-medium">
            <a href="#about" className="block hover:text-blue-600">About</a>
            <a href="#skills" className="block hover:text-blue-600">Skills</a>
            <a href="#projects" className="block hover:text-blue-600">Projects</a>
            <a href="#contact" className="block hover:text-blue-600">Contact</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
          Hi, I'm <span className="text-blue-600">Abdullah</span>
        </h2>
        <p className="mt-6 text-xl text-gray-700 max-w-2xl mx-auto">
          A modern and passionate <span className="font-semibold">Software Developer</span> who builds
          responsive, clean, and beautiful user interfaces using HTML, CSS, JavaScript, and React.
        </p>
        <button className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-xl text-lg shadow hover:bg-blue-700 transition">
          Hire Me
        </button>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-blue-600 mb-6">About Me</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            I am a Software Developer who loves building modern, clean, and scalable applications.
            I specialize in front-end development using <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, and <strong>React</strong>.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-blue-600 mb-10">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Git",
              "Responsive Design",
              "UI/UX Basics",
              "APIs",
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white shadow rounded-xl py-6 text-lg font-semibold hover:shadow-lg transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-blue-600 mb-10">Projects</h3>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold">Portfolio Website</h4>
              <p className="mt-3 text-gray-700">A modern portfolio website built using React and Tailwind CSS.</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold">UI Component Library</h4>
              <p className="mt-3 text-gray-700">A reusable UI component library using pure CSS and JavaScript.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-blue-600 mb-6">Contact Me</h3>
          <p className="text-lg text-gray-700 mb-8">Fill out the form and I will receive your message by email.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              emailjs
                .send(
                  "service_tc83qtk",      // Replace
                  "template_6z26wly",     // Replace
                  {
                    from_name: e.target.name.value,
                    from_email: e.target.email.value,
                    message: e.target.message.value,
                  },
                  "TSLA08majE3qq2Ogb"       // Replace
                )
                .then(() => alert("Message sent!"))
                .catch(() => alert("Failed to send message"));
            }}
            className="max-w-xl mx-auto bg-white shadow rounded-xl p-8 space-y-6 text-left"
          >
            <div>
              <label className="block font-semibold mb-2">Name</label>
              <input type="text" name="name" className="w-full p-3 border rounded-lg" required />
            </div>

            <div>
              <label className="block font-semibold mb-2">Email</label>
              <input type="email" name="email" className="w-full p-3 border rounded-lg" required />
            </div>

            <div>
              <label className="block font-semibold mb-2">Message</label>
              <textarea name="message" rows="5" className="w-full p-3 border rounded-lg" required></textarea>
            </div>

            <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl text-lg shadow hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 bg-blue-600 text-center text-white text-lg mt-10">
        © {new Date().getFullYear()} Abdullah Suleiman — All Rights Reserved
      </footer>
    </div>
  );
}
