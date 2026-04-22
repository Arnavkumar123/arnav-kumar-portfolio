"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { site } from "@/utils/site-data";

export function Preloader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#f7f4ee]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
        >
          <motion.div
            className="relative flex flex-col items-center gap-5 rounded-[2rem] border border-white/70 bg-white/80 px-10 py-12 text-center shadow-[0_24px_90px_rgba(15,23,42,0.12)] backdrop-blur-2xl"
            initial={{ scale: 0.96, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-radial-glow opacity-60" />
            <div className="flex items-center gap-3">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-sky-300/20 bg-sky-400/10">
                <span className="absolute h-10 w-10 rounded-full border border-sky-300/30 animate-pulseGlow" />
                <LoaderCircle className="h-6 w-6 animate-spin text-sky-700" />
              </span>
              <div className="text-left">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Loading</p>
                <h1 className="mt-1 text-xl font-semibold text-slate-950">{site.name}</h1>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-6 text-slate-600">
              Preparing a premium portfolio experience with soft gradients, glass surfaces, and immersive motion.
            </p>
            <div className="h-1.5 w-52 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
