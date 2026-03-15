"use client";

import { motion } from "framer-motion";
import Reveal from "../Components/Reveal";
import CertificatesSection from "../Components/Certificates";
import Link from "next/link";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Home() {
   const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showContact, setShowContact] = useState(false);

  const sendMessage = (e:any) => {
    e.preventDefault();

    emailjs.send(
      "service_dnvafcl",
      "template_bfo19df",
      {
        name: name,
        email: email,
        message: message
      },
      "zT80Z4Urpv9W4G7BX"
    )
    .then(() => {
      alert("Message sent!");
    });
  };
  return (
    <main className="relative bg-[#0b0b12] text-gray-200 min-h-screen px-6 md:px-20 py-24 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full top-[-200px] left-[-200px]" />
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full bottom-[-200px] right-[-200px]" />

      {/* HERO */}
<section className="relative z-10 max-w-6xl mx-auto mb-40 flex flex-col md:flex-row items-center justify-between gap-16">

  {/* LEFT TEXT */}
  <div className="text-center md:text-left max-w-xl">

    <motion.h1
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent"
    >
      Kabir Keswani
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="text-xl md:text-2xl text-blue-400 mb-8"
    >
      Real-Time Systems Developer | Game Engine Architect
    </motion.p>

    <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.6 }}
  className="flex flex-wrap justify-center md:justify-start gap-4"
>

  <motion.a
    href="#projects"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium shadow-lg shadow-purple-500/30 hover:shadow-purple-500/60 transition"
  >
    View Projects
  </motion.a>

  <motion.a
    href="/kabircv.pdf"
    target="_blank"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className="px-8 py-3 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition"
  >
    Download CV
  </motion.a>

  <motion.a
    href="#education"
    whileHover={{ scale: 1.05 }}
    className="px-6 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition"
  >
    Education
  </motion.a>

  <motion.a
    href="#certificates"
    whileHover={{ scale: 1.05 }}
    className="px-6 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition"
  >
    Certificates
  </motion.a>

  <motion.a
    href="#achievements"
    whileHover={{ scale: 1.05 }}
    className="px-6 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition"
  >
    Achievements
  </motion.a>

</motion.div>
      {/* <motion.a
        href="#projects"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium shadow-lg shadow-purple-500/30 hover:shadow-purple-500/60 transition"
      >
        View Projects
      </motion.a>

      <motion.a
        href="/kabircv.pdf"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-3 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition"
      >
        Download CV
      </motion.a> */}
    {/* </motion.div> */}
  </div>

  {/* RIGHT IMAGE — CYBERPUNK STYLE */}
<motion.div
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="relative group"
>

  {/* Animated Neon Back Glow */}
  <div className="absolute -inset-10 bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 opacity-40 blur-3xl rounded-full animate-pulse" />

  {/* Outer Ring */}
  <div className="absolute -inset-4 rounded-full border border-purple-500/40 group-hover:border-blue-400 transition duration-500 blur-sm" />

  {/* Floating Image */}
  <motion.img
    src="/kabir.png"
    alt="Kabir Keswani"
    className="relative z-10 w-[320px] md:w-[400px] drop-shadow-[0_0_40px_rgba(139,92,246,0.6)]"
    whileHover={{ scale: 1.05 }}
    animate={{ y: [0, -10, 0] }}
    transition={{
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }}
  />

</motion.div>

</section>

      {/* SYSTEMS ARCHITECTURE */}
      <Reveal>
        <section className="max-w-5xl mx-auto mb-32">
          <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
            Systems Architecture — PURGE
          </h2>

          <div className="bg-[#141421] p-10 rounded-2xl border border-purple-500/20 mb-12">
            <p className="text-gray-300 leading-relaxed mb-6">
              I am building <span className="text-purple-400 font-semibold">PURGE</span>,
              a procedural narrative and world-state engine designed to manage
              complex story universes through deterministic rules, validation,
              and AI-assisted authoring.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Architected in Python, PURGE models canon truths, narrative rules,
              timeline events, dependency graphs, and integrity checks —
              ensuring internal consistency while enabling controlled evolution
              of world state.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Canon management layer for immutable truths",
              "Rule engine blocking invalid narrative transitions",
              "Timeline & act-based validation system",
              "Dependency graph for narrative causality",
              "Snapshotting & integrity scoring",
              "VerseMind — AI-assisted structured proposals"
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-[#111122] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* TECH STACK */}
      <Reveal>
        <section className="max-w-6xl mx-auto mb-32">
          <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
            Technical Stack & Engine Focus
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
            >
              <h3 className="text-blue-400 mb-4 text-xl font-semibold">
                Core Languages
              </h3>
              <ul className="space-y-2 text-gray-400">
                <li>C++17 (Engine Core)</li>
                <li>Python (Systems & Narrative Engine)</li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
            >
              <h3 className="text-blue-400 mb-4 text-xl font-semibold">
                Graphics & Real-Time Systems
              </h3>
              <ul className="space-y-2 text-gray-400">
                <li>OpenGL Rendering</li>
                <li>GLFW Input Handling</li>
                <li>ImGui Tooling</li>
                <li>GLM Math Library</li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
            >
              <h3 className="text-blue-400 mb-4 text-xl font-semibold">
                Architecture Focus
              </h3>
              <ul className="space-y-2 text-gray-400">
                <li>Modular Engine Design</li>
                <li>Procedural Generation</li>
                <li>Dependency Graph Modeling</li>
                <li>Performance Optimization</li>
                <li>Deterministic Rule Systems</li>
              </ul>
            </motion.div>

          </div>
        </section>
      </Reveal>
{/* BLENDER PROJECT */}
<Reveal>
  <section className="max-w-6xl mx-auto mb-32">
    <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
      Blender — Modular Weapon Assembly
    </h2>

    <div className="relative group p-8 bg-[#141421] rounded-2xl border border-purple-500/20 hover:border-purple-500 transition overflow-hidden">

      {/* Description */}
      <div className="relative z-10 max-w-3xl">
        <p className="text-gray-300 mb-4 leading-relaxed">
          This is my first hands-on Blender project: a weapon assembly sequence
          focused on structural alignment, modular integration, and how
          components interact within a real assembly pipeline.
        </p>

        <p className="text-gray-400 leading-relaxed">
          These assemblies are designed with future integration into PURGE in mind —
          where modular assets and system-driven interactions form the core experience.
        </p>
      </div>

      {/* Hover Video Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <video
          src="/blender-assembly.mp4"
          className="max-w-4xl rounded-xl shadow-2xl"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

    </div>
  </section>
</Reveal>
{/* KATANA ASSET */}
<Reveal>
  <section className="max-w-6xl mx-auto mb-32">
    <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
      Katana — Stylized Weapon Design
    </h2>

    <div className="relative group p-8 bg-[#141421] rounded-2xl border border-purple-500/20 hover:border-purple-500 transition overflow-hidden">

      {/* Description */}
      <div className="relative z-10 max-w-3xl">
        <p className="text-gray-300 mb-4 leading-relaxed">
          A stylized katana designed with a focus on silhouette clarity,
          blade curvature balance, and material contrast. The goal was to
          explore form readability and minimal detailing while maintaining
          a strong visual identity.
        </p>

        <p className="text-gray-400 leading-relaxed">
          Built with modular thinking in mind, this asset is structured
          for integration into future real-time systems where asset reuse
          and system-driven interaction matter.
        </p>
      </div>

      {/* Hover Image Reveal */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <img
          src="/katana.png"
          alt="Katana Asset"
          className="max-w-4xl rounded-xl shadow-2xl"
        />
      </div>

    </div>
  </section>
</Reveal>
{/* TRIDENT ASSET */}
<Reveal>
  <section className="max-w-6xl mx-auto mb-32">
    <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
      Trident — Mythic Weapon Study
    </h2>

    <div className="relative group p-8 bg-[#141421] rounded-2xl border border-purple-500/20 hover:border-blue-500 transition overflow-hidden">

      {/* Description */}
      <div className="relative z-10 max-w-3xl">
        <p className="text-gray-300 mb-4 leading-relaxed">
          A stylized trident concept focused on symmetry, silhouette strength,
          and structural hierarchy. The design explores vertical balance and
          visual weight distribution across multi-pronged geometry.
        </p>

        <p className="text-gray-400 leading-relaxed">
          Built with modular breakdown in mind, allowing for separation of
          shaft, prongs, and detailing — preparing the asset for real-time
          system integration and interaction logic.
        </p>
      </div>

      {/* Hover Image Reveal */}
    {/* Hover Image Reveal */}
<div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center bg-black/80 backdrop-blur-sm">
  <img
    src="/trident.png"
    alt="Trident Asset"
    className="max-w-4xl rounded-xl shadow-2xl"
  />
</div>

    </div>
  </section>
</Reveal>
      {/* PROJECTS */}
      <Reveal>
        <section id="projects" className="max-w-6xl mx-auto mb-32">
          <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
            Projects
          </h2>

          <div className="space-y-10">

            <Link href="/projects/purge-engine">
             <motion.div
  whileHover={{ scale: 1.03 }}
  className="relative overflow-hidden p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-blue-500 transition cursor-pointer"
>

  {/* Animated Pulse Glow */}
  <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 animate-pulse blur-2xl" />

  <div className="relative z-10">
    <h3 className="text-2xl text-blue-400 mb-4">
      Rhymora — Real-Time AI DJ System
    </h3>

    <p className="text-gray-400 mb-6 leading-relaxed">
      Modular Python-based AI DJ system combining audio signal processing,
      machine learning, and rule-based transition logic to deliver adaptive
      music mixing with BPM/key detection, spectral profiling, and
      reinforcement learning-enhanced track progression.
    </p>

    {/* Animated Equalizer Bars */}
    <div className="flex items-end gap-2 h-12">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ height: [10, 40, 15, 35, 20] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.1,
          }}
          className="w-2 bg-gradient-to-t from-blue-500 to-purple-500 rounded"
        />
      ))}
    </div>
  </div>
</motion.div>
            </Link>

            <Link href="/projects/purge-narrative">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="cursor-pointer p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
              >
                <h3 className="text-2xl text-blue-400 mb-4">
                  PURGE — Procedural Narrative Engine
                </h3>
                <p className="text-gray-400">
                  Deterministic world-state engine with canon validation,
                  rule enforcement, and AI-assisted structured evolution.
                </p>
              </motion.div>
            </Link>

          </div>
        </section>
      </Reveal>
{/* EDUCATION */}
<Reveal>
  <section id="education" className="max-w-6xl mx-auto mb-32">
    <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
      Education
    </h2>

    <div className="space-y-6">

      <motion.div
  whileHover={{ scale: 1.05 }}
  className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
>
  <h3 className="text-xl text-blue-400 mb-2">
    Bachelor of Technology — Computer Science and Engineering
  </h3>

  <p className="text-gray-400">
    Lovely Professional University, Punjab, India
  </p>

  <p className="text-gray-500 mt-2">
    CGPA: 7.05 | Aug 2023 – Present
  </p>
</motion.div>

      <motion.div
  whileHover={{ scale: 1.05 }}
  className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
>
        <h3 className="text-xl text-blue-400 mb-2">
          Higher Secondary Education
        </h3>

        <p className="text-gray-400">
          Mayoor School, Noida, India
        </p>

        <p className="text-gray-500 mt-2">
          Completed April 2023
        </p>
      </motion.div>

    </div>
  </section>
</Reveal>

{/* CERTIFICATES */}
{/* CERTIFICATES */}
<Reveal>
  <section id="certificates" className="mb-32">
    <CertificatesSection />
  </section>
</Reveal>

{/* ACHIEVEMENTS */}
<Reveal>
  <section id="achievements" className="max-w-6xl mx-auto mb-32">
    <h2 className="text-3xl font-semibold mb-12 text-center text-purple-400">
      Achievements
    </h2>

    <div className="space-y-6">

      <motion.div
  whileHover={{ scale: 1.05 }}
  className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
>
        <p className="text-gray-300">
          Qualified for Smart India Hackathon 2025 beyond the college level among 21,000+ participants.
        </p>
      </motion.div>

      <motion.div
  whileHover={{ scale: 1.05 }}
  className="p-8 bg-[#141421] rounded-xl border border-purple-500/20 hover:border-purple-500 transition"
>
        <p className="text-gray-300">
          Top 10 finish among 300 teams in the Code-A-Haunt Hackathon under my leadership.
        </p>
      </motion.div>

    </div>
  </section>
</Reveal>
       {/* CONTACT */}
      <Reveal>
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8 text-purple-400">
            Connect
          </h2>

         <div className="space-y-4 text-gray-400">

<div className="flex flex-col items-center gap-4 text-gray-400">

<motion.p
  whileHover={{ x: 6 }}
  onClick={() => setShowContact(true)}
  className="cursor-pointer hover:text-purple-400 transition"
>
  kabir28keswani@gmail.com
</motion.p>

  <motion.a
    whileHover={{ x: 6 }}
    href="https://github.com/kabirak2"
    target="_blank"
    rel="noopener noreferrer"
    className="cursor-pointer hover:text-purple-400 transition"
  >
    GitHub
  </motion.a>

  <motion.a
    whileHover={{ x: 6 }}
    href="https://www.linkedin.com/in/kabirkeswani/"
    target="_blank"
    rel="noopener noreferrer"
    className="cursor-pointer hover:text-purple-400 transition"
  >
    LinkedIn
  </motion.a>

</div>

</div>
        </section>
      </Reveal>
{showContact && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">

    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative bg-[#141421] border border-purple-500/20 p-8 rounded-2xl w-[420px] shadow-xl shadow-purple-500/10"
    >

      {/* glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 blur-xl rounded-2xl"></div>

      <div className="relative z-10">

        <h3 className="text-xl text-purple-400 mb-6">
          Send Message
        </h3>

        <form onSubmit={sendMessage} className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="w-full p-3 bg-[#0b0b12] border border-purple-500/20 rounded-lg focus:border-purple-400 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full p-3 bg-[#0b0b12] border border-purple-500/20 rounded-lg focus:border-purple-400 outline-none"
          />

          <textarea
            placeholder="Message"
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
            className="w-full p-3 bg-[#0b0b12] border border-purple-500/20 rounded-lg h-28 focus:border-purple-400 outline-none"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-3 rounded-lg"
          >
            Send Message
          </motion.button>

        </form>

        <button
          onClick={() => setShowContact(false)}
          className="mt-5 text-gray-400 hover:text-purple-400 transition"
        >
          Close
        </button>

      </div>

    </motion.div>

  </div>
)}
    </main>
  );
}