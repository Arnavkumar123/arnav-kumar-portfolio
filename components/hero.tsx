"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Cpu, MapPin, Play } from "lucide-react";
import { heroStats, site, typingRoles } from "@/utils/site-data";
import { ParticleField } from "@/components/ui/particle-field";
import { TypingText } from "@/components/ui/typing-text";
import { CtaButton } from "@/components/ui/cta-button";
import { GlassCard } from "@/components/ui/glass-card";
import { BrandPill } from "@/components/ui/brand-pill";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-shell relative overflow-hidden pb-24 pt-12 sm:pb-28 sm:pt-14 lg:pt-18">
      <div className="absolute inset-0 -z-10 bg-grid opacity-[0.14]" />
      <div className="absolute inset-0 -z-10 bg-radial-glow opacity-70" />
      <ParticleField />

      <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="relative">
          <div className="mb-8 flex flex-wrap gap-3">
            <BrandPill>
              <MapPin className="h-3.5 w-3.5 text-cyan-300" />
              {site.location}
            </BrandPill>
            <BrandPill>
              <Cpu className="h-3.5 w-3.5 text-violet-300" />
              Software Developer
            </BrandPill>
          </div>

          <motion.p
            className="text-xs uppercase tracking-[0.4em] text-cyan-200/80"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {site.name}
          </motion.p>

          <motion.h1
            className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-gradient">Software Developer</span>
            <span className="mt-2 block text-slate-100">creating interfaces that feel alive.</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            {site.tagline}
          </motion.p>

          <motion.div
            className="mt-7 flex min-h-[3rem] items-center text-sm text-slate-300 sm:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            <span className="mr-3 text-slate-400">Currently exploring</span>
            <TypingText items={typingRoles} className="font-medium text-cyan-200" />
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
          >
            <CtaButton href="#projects">View Projects</CtaButton>
            <CtaButton href="#contact" variant="secondary">
              Contact Me
            </CtaButton>
          </motion.div>

          <motion.div
            className="mt-12 grid gap-3 sm:grid-cols-3"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
          >
            {heroStats.map((stat) => (
              <div key={stat.value} className="glass-panel rounded-2xl p-4">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative"
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -right-4 bottom-8 h-36 w-36 rounded-full bg-violet-500/20 blur-3xl" />

          <GlassCard className="relative overflow-hidden p-0">
            <div className="border-b border-white/10 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signal / 01</p>
                  <p className="mt-2 text-lg font-semibold text-white">Personal developer portfolio</p>
                </div>
                <BrandPill>
                  <Play className="h-3.5 w-3.5 fill-cyan-300 text-cyan-300" />
                  Live-ready
                </BrandPill>
              </div>
            </div>

            <div className="relative grid gap-5 p-6">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/[0.08] via-transparent to-violet-400/[0.08]" />
              <div className="relative flex items-center gap-4">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.75rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/[0.18] to-violet-400/[0.12] shadow-glow">
                  <div className="absolute inset-0 rounded-[1.75rem] bg-cyan-300/10 blur-2xl" />
                  <span className="relative text-2xl font-semibold tracking-[0.28em] text-white">AK</span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Arnav Kumar</p>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-300">
                    Building product-minded software with a soft spot for motion, clarity, and dependable systems.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-panel rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Focus</p>
                  <p className="mt-2 text-sm font-medium text-white">User experience + scalable execution</p>
                </div>
                <div className="glass-panel rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Stack</p>
                  <p className="mt-2 text-sm font-medium text-white">Next.js, Flutter, Node.js, Firebase</p>
                </div>
              </div>

              <div className="grid gap-3">
                {[
                  "Crafting responsive interfaces with subtle depth",
                  "Debugging, reviewing, and tightening release quality",
                  "Designing systems that stay elegant under scale",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-medium text-cyan-200">
                      0{index + 1}
                    </span>
                    <p className="text-sm text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          <motion.div
            className="absolute -bottom-6 left-6 hidden rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-glow backdrop-blur-xl md:block"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Availability</p>
            <p className="mt-2 text-sm text-white">Open for ambitious product work</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="mt-16 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
        Scroll to explore
      </motion.a>
    </section>
  );
}
