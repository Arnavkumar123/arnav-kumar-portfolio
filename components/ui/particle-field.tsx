"use client";

import { motion } from "framer-motion";

type Particle = {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
};

const particles: Particle[] = [
  { left: "8%", top: "16%", size: 10, delay: 0, duration: 13 },
  { left: "18%", top: "74%", size: 8, delay: 1.2, duration: 15 },
  { left: "32%", top: "28%", size: 12, delay: 0.4, duration: 14 },
  { left: "52%", top: "12%", size: 7, delay: 1.6, duration: 16 },
  { left: "68%", top: "24%", size: 11, delay: 0.8, duration: 14 },
  { left: "78%", top: "70%", size: 9, delay: 1.4, duration: 15 },
  { left: "90%", top: "18%", size: 8, delay: 0.5, duration: 13 },
  { left: "86%", top: "52%", size: 10, delay: 1.1, duration: 17 },
  { left: "48%", top: "82%", size: 9, delay: 0.7, duration: 14 },
  { left: "24%", top: "52%", size: 7, delay: 1.8, duration: 16 },
];

export function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <motion.span
          key={`${particle.left}-${index}`}
          className="absolute rounded-full bg-cyan-300/40 blur-[1px]"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -16, 0],
            x: [0, 10, 0],
            opacity: [0.18, 0.85, 0.2],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

