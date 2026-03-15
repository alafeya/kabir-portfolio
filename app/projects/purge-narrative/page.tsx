"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NarrativeEngine() {
const baseTitle = "PURGE";
const expandedTitle = "Procedural Universe Real Game Engine";

const [titleText, setTitleText] = useState(baseTitle);
const [index, setIndex] = useState(0);
const [typing, setTyping] = useState(false);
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
  useEffect(() => {
  if (!typing) return;

  if (index <= expandedTitle.length) {
    const timeout = setTimeout(() => {
      setTitleText(expandedTitle.slice(0, index));
      setIndex((prev) => prev + 1);
    }, 35);

    return () => clearTimeout(timeout);
  }
}, [index, typing]);
const startTyping = () => {
  setIndex(0);
  setTyping(true);
};

const resetTitle = () => {
  setTyping(false);
  setTitleText(baseTitle);
};
// const typeWriter = () => {
//   if (typing) return;

//   setTyping(true);
//   setTitleText("");

//   let i = 0;

//   const interval = setInterval(() => {
//     if (i >= expandedTitle.length) {
//       clearInterval(interval);
//       setTyping(false);
//       return;
//     }

//     setTitleText((prev) => prev + expandedTitle[i]);
//     i++;
//   }, 35);
// };
// const resetTitle = () => {
//   setTitleText(baseTitle);
// };

// const resetTitle = () => {
//   setTitleText(baseTitle);
// };

  // const fetchFact = async () => {
  //   const res = await fetch("https://api.quotable.io/random");
  //   const data = await res.json();
  //   setFact(data.content);
  // };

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

     <h1
  onMouseEnter={startTyping}
  onMouseLeave={resetTitle}
  className="text-4xl font-bold mb-8 text-blue-400 cursor-default"
>
  {titleText}
  <span className="animate-pulse">|</span>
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
      <a
  href="https://github.com/kabirak2/-purg-e-ngine-"
  target="_blank"
  rel="noopener noreferrer"
>
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className="px-6 py-3 bg-blue-500 rounded-lg mb-8"
  >
    Visit
  </motion.button>
</a>

      {/* {fact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-6 bg-[#111122] rounded-xl border border-blue-500/30"
        >
          {fact}
        </motion.div>
      )} */}
    </motion.main>
  );
}