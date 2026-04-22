"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });

  return (
    <div className="fixed left-0 top-0 z-[60] h-1 w-full">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500"
        style={{ scaleX }}
      />
    </div>
  );
}
