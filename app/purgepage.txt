"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NarrativeEngine() {
  const [integrity, setIntegrity] = useState(0);
  const [fact, setFact] = useState("");

  useEffect(() => {
    let value = 0;
    const interval = setInterval(() => {
      value += 1;
      if (value >= 92) {
        value = 92;
        clearInterval(interval);
      }
      setIntegrity(value);
    }, 30);
  }, []);

  const fetchFact = async () => {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    setFact(data.content);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-black text-white px-8 py-24 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full bottom-[-200px] right-[-200px]" />

      <Link href="/">
        <motion.div
          whileHover={{ x: -5 }}
          className="mb-10 text-blue-400 cursor-pointer"
        >
          ← Back to Portfolio
        </motion.div>
      </Link>

      <h1 className="text-4xl font-bold mb-8 text-blue-400">
        PURGE — Procedural Narrative Engine
      </h1>

      <p className="max-w-3xl text-gray-400 mb-10">
        Deterministic world-state engine modeling canon truths,
        rule validation, dependency graphs, and structured evolution.
      </p>

      {/* Integrity Meter */}
      <div className="mb-12">
        <h3 className="text-blue-400 mb-3">World-State Integrity</h3>
        <div className="w-full bg-[#111122] rounded-full h-6 overflow-hidden border border-blue-500/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${integrity}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>
        <p className="text-gray-400 mt-2">{integrity}% Stability</p>
      </div>

      {/* Narrative Simulation */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={fetchFact}
        className="px-6 py-3 bg-blue-500 rounded-lg mb-8"
      >
        Simulate Narrative Event
      </motion.button>

      {fact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-6 bg-[#111122] rounded-xl border border-blue-500/30"
        >
          {fact}
        </motion.div>
      )}
    </motion.main>
  );
}