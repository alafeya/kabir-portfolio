"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Rhymora() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-[#0b0b12] text-white px-8 py-24 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full top-[-200px] right-[-200px]" />

      <Link href="/">
        <motion.div
          whileHover={{ x: -5 }}
          className="mb-10 text-blue-400 cursor-pointer"
        >
          ← Back to Portfolio
        </motion.div>
      </Link>

      <h1 className="text-4xl font-bold mb-8 text-blue-400">
        Rhymora — Real-Time AI DJ System
      </h1>

      <p className="max-w-3xl text-gray-400 mb-12 leading-relaxed">
        Rhymora is a modular, Python-based real-time AI DJ system that combines
        audio signal processing, machine learning, and rule-based transition
        logic to deliver adaptive music mixing.
      </p>

      <p className="max-w-3xl text-gray-400 mb-12 leading-relaxed">
        It features automated track analysis (BPM/key detection and spectral
        profiling), low-latency mixing, reinforcement learning–enhanced set
        progression, and structured metadata management. The system is
        containerized with Docker, scalable for streaming or live venues, and
        designed to integrate with external APIs for crowd analytics and event
        control systems.
      </p>

      {/* Animated Equalizer */}
      <div className="flex items-end gap-2 h-16 mt-12">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: [10, 50, 20, 60, 30] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.08,
            }}
            className="w-3 bg-gradient-to-t from-blue-500 to-purple-500 rounded"
          />
        ))}
      </div>
    </motion.main>
  );
}