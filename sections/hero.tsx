"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, Sparkles } from "lucide-react";
import { BrandPill } from "@/components/ui/brand-pill";
import { CtaButton } from "@/components/ui/cta-button";
import { ParticleField } from "@/components/ui/particle-field";
import { TypingText } from "@/components/ui/typing-text";
import { heroStats, site, typingRoles } from "@/utils/site-data";

const HeroScene = dynamic(
  () => import("@/components/hero-scene").then((module) => module.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="h-[24rem] rounded-[2.2rem] border border-white/70 bg-white/70 shadow-[0_30px_100px_rgba(15,23,42,0.12)] sm:h-[28rem]" />
    ),
  },
);

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-shell relative overflow-hidden pb-20 pt-10 sm:pb-24 sm:pt-14">
      <div className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.18),transparent_22%),radial-gradient(circle_at_80%_10%,rgba(139,92,246,0.16),transparent_24%),radial-gradient(circle_at_50%_70%,rgba(16,185,129,0.08),transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-[0.35]" />
      <ParticleField />

      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <div className="flex flex-wrap gap-3">
            <BrandPill>
              <MapPin className="h-3.5 w-3.5 text-sky-600" />
              {site.location}
            </BrandPill>
            <BrandPill>
              <BadgeCheck className="h-3.5 w-3.5 text-violet-600" />
              Aspiring Software Developer
            </BrandPill>
          </div>

          <motion.p
            className="mt-8 text-xs uppercase tracking-[0.45em] text-slate-500"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {site.name}
          </motion.p>

          <motion.h1
            className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[0.92] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-gradient block">Ananya Mohanty</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            Aspiring Software Developer
          </motion.p>

          <motion.p
            className="mt-2 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            {site.tagline}
          </motion.p>

          <motion.div
            className="mt-6 flex min-h-[2.5rem] items-center text-sm text-slate-600 sm:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
          >
            <span className="mr-3 text-slate-500">Currently</span>
            <TypingText items={typingRoles} className="font-medium text-slate-950" />
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
          >
            <CtaButton href="#projects">Explore RxTick</CtaButton>
            <CtaButton href="#contact" variant="secondary">
              Contact Ananya
            </CtaButton>
          </motion.div>

          <motion.div
            className="mt-12 grid gap-4 sm:grid-cols-3"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
          >
            {heroStats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
              >
                <p className="text-2xl font-semibold text-slate-950">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-sky-400/20 blur-3xl"
            data-parallax="20"
          />
          <motion.div
            className="absolute -right-4 bottom-8 h-36 w-36 rounded-full bg-violet-400/18 blur-3xl"
            data-parallax="28"
          />

          <div data-reveal>
            <HeroScene />
          </div>

          <div className="pointer-events-none absolute -bottom-4 right-6 hidden rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_14px_40px_rgba(15,23,42,0.1)] backdrop-blur-xl md:block">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Story flow</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-700">
              <Sparkles className="h-4 w-4 text-sky-600" />
              Scroll to move through the portfolio
            </p>
          </div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="mt-14 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.32 }}
      >
        <ArrowRight className="h-4 w-4 rotate-90" />
        Begin the story
      </motion.a>
    </section>
  );
}
