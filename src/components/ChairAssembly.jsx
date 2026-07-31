import React from "react";
import { motion } from "framer-motion";

const parts = [
  // backrest
  { d: "M60 10 h30 a6 6 0 0 1 6 6 v70 a6 6 0 0 1 -6 6 h-30 a6 6 0 0 1 -6 -6 v-70 a6 6 0 0 1 6 -6 z", from: { x: -60, y: -40, rotate: -20 }, fill: "#1D1D1B" },
  // seat
  { d: "M50 92 h70 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-70 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 z", from: { x: 0, y: -50, rotate: 0 }, fill: "#4A6670" },
  // front-left leg
  { d: "M56 116 h8 v46 h-8 z", from: { x: -50, y: 40, rotate: 30 }, fill: "#B8926A" },
  // front-right leg
  { d: "M112 116 h8 v46 h-8 z", from: { x: 50, y: 40, rotate: -30 }, fill: "#B8926A" },
  // back-left leg
  { d: "M70 116 h6 v40 h-6 z", from: { x: -30, y: 60, rotate: 20 }, fill: "#D1A054" },
  // back-right leg
  { d: "M100 116 h6 v40 h-6 z", from: { x: 30, y: 60, rotate: -20 }, fill: "#D1A054" },
];

export default function ChairAssembly({ className = "" }) {
  return (
    <svg viewBox="0 0 176 176" className={className}>
      {parts.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          fill={p.fill}
          initial={{ opacity: 0, x: p.from.x, y: p.from.y, rotate: p.from.rotate }}
          whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
