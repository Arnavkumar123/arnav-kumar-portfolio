"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Compass, Layers3, Sparkles } from "lucide-react";
import { site } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const focusAreas = [
  {
    icon: Sparkles,
    title: "Impact-driven software",
    text: "I enjoy building tools that feel intuitive, helpful, and memorable from the first interaction.",
  },
  {
    icon: Layers3,
    title: "Scalable solutions",
    text: "I focus on clean structure, maintainability, and systems that can grow without becoming fragile.",
  },
  {
    icon: Compass,
    title: "Career direction",
    text: "My goal is to keep growing professionally while contributing to innovative tech teams and products.",
  },
];

export function About() {
  return (
    <section id="about" className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="A developer who cares about how software feels, not just how it functions."
          lead="I’m an MCA student at KIIT, and I like turning rough requirements into thoughtful interfaces and dependable product experiences."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.98fr_1.02fr]">
        <Reveal>
          <GlassCard className="h-full">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{site.location}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{site.name}</h3>
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-300 sm:text-base">
              I’m passionate about building impactful software that helps people move faster, understand things
              clearly, and enjoy the experience of using it. My work style leans toward thoughtful UI, steady
              execution, and making complex ideas feel approachable.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "MCA student at KIIT",
                "Focused on user experience",
                "Practical, scalable engineering",
                "Clean UI with smooth interactions",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid gap-6">
          {focusAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <GlassCard className="flex h-full items-start gap-4">
                  <motion.div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/[0.15] to-violet-400/10 text-cyan-200"
                    whileHover={{ rotate: 4, scale: 1.06 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
