"use client";

import { motion } from "framer-motion";
import { BadgeCheck, BellRing, BrainCircuit, ShieldCheck } from "lucide-react";
import { projects } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { CtaButton } from "@/components/ui/cta-button";

const projectHighlights = [
  "Smart medicine schedules",
  "Gentle reminder flows",
  "AI-assisted guidance",
  "Reliable Firebase sync",
];

export function Projects() {
  const project = projects[0];

  return (
    <section id="projects" className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Featured work built to feel polished the second someone lands on it."
          lead="This showcase centers on RxTick, an AI-powered medicine reminder app designed for calm, clarity, and trust."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <TiltCard className="h-full">
            <GlassCard className="overflow-hidden p-0">
              <div className="relative border-b border-white/10 px-6 py-5">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-transparent to-violet-400/10" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Featured Project</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
                    <p className="mt-2 text-sm text-cyan-200">{project.subtitle}</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                    Product-ready concept
                  </div>
                </div>
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-[0.92fr_1.08fr]">
                <div className="relative">
                  <div className="mx-auto max-w-sm rounded-[2rem] border border-white/10 bg-slate-950/[0.85] p-4 shadow-[0_20px_80px_rgba(2,8,23,0.6)]">
                    <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Today</p>
                          <p className="mt-2 text-lg font-semibold text-white">RxTick dashboard</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-cyan-400/10" />
                      </div>

                      <div className="mt-5 rounded-2xl border border-cyan-400/[0.15] bg-cyan-400/[0.08] p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-cyan-100/70">Next reminder</p>
                            <p className="mt-1 text-base font-medium text-white">Medicine A - 8:00 PM</p>
                          </div>
                          <BellRing className="h-5 w-5 text-cyan-200" />
                        </div>
                        <div className="mt-4 h-2 rounded-full bg-white/[0.08]">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                            animate={{ width: ["36%", "82%", "36%"] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          ["AI prompt", "Ask dosage questions naturally"],
                          ["Sync", "Firebase-backed notifications"],
                        ].map(([title, body]) => (
                          <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-sm font-medium text-white">{title}</p>
                            <p className="mt-2 text-xs leading-6 text-slate-400">{body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                    <div className="absolute -right-2 top-8 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-glow backdrop-blur-xl md:block">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Tech</p>
                    <p className="mt-2 text-sm text-white">Flutter + Firebase</p>
                  </div>
                </div>

                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-sm leading-7 text-slate-300">{project.summary}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-3">
                    {[
                      { icon: BrainCircuit, label: "AI assisted reminders" },
                      { icon: ShieldCheck, label: "Reliable notification handling" },
                      { icon: BadgeCheck, label: "Polished cross-platform UX" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200">
                            <Icon className="h-4 w-4" />
                          </span>
                          <p className="text-sm text-slate-200">{item.label}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <CtaButton href={project.github} external variant="secondary">
                      GitHub
                    </CtaButton>
                    <CtaButton href={project.live} disabled>
                      Live Demo
                    </CtaButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          </TiltCard>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-6">
            <GlassCard>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Why it stands out</p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                  Designed for a calm, healthcare-first experience instead of a noisy utility app.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-violet-300" />
                  Uses a modern AI layer to make reminders feel conversational and helpful.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-300" />
                  Built to scale across reminders, medication logs, and future health features.
                </li>
              </ul>
            </GlassCard>

            <GlassCard>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Project surface</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {projectHighlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-400/10 to-violet-400/10 px-4 py-4 text-sm leading-7 text-slate-200">
                A recruiter can understand the product story in seconds, then scroll for the technical depth underneath.
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
