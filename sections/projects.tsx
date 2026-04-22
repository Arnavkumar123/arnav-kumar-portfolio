"use client";

import { motion } from "framer-motion";
import { Mic, BrainCircuit, Database, Pill, ArrowUpRight } from "lucide-react";
import { projects } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { CtaButton } from "@/components/ui/cta-button";

export function Projects() {
  const project = projects[0];

  return (
    <section id="projects" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="One featured project, told like a product story."
          lead="RxTick is the center of the portfolio because it shows a real problem, a clear interface, and a thoughtful combination of AI, reminders, and lightweight storage."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div data-reveal>
          <Reveal>
            <TiltCard className="h-full">
              <GlassCard className="overflow-hidden p-0">
              <div className="relative border-b border-white/70 px-6 py-5">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,165,233,0.12),transparent,rgba(139,92,246,0.12))]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Featured Project</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">{project.name}</h3>
                    <p className="mt-2 text-sm text-sky-700">{project.subtitle}</p>
                  </div>
                  <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                    Product story
                  </div>
                </div>
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-[0.94fr_1.06fr]">
                <div className="relative">
                  <div className="mx-auto max-w-sm rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-[0_30px_90px_rgba(15,23,42,0.12)]">
                    <div className="rounded-[1.4rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,250,252,0.92))] p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Home</p>
                          <p className="mt-2 text-lg font-semibold text-slate-950">RxTick dashboard</p>
                        </div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-400/10 text-sky-700">
                          <Pill className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-sky-700/70">Next reminder</p>
                            <p className="mt-1 text-base font-medium text-slate-950">Medication A - 8:00 PM</p>
                          </div>
                          <Mic className="h-5 w-5 text-sky-700" />
                        </div>
                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500"
                            animate={{ width: ["34%", "84%", "34%"] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          ["AI voice assistant", "Guides users with a natural, hands-free experience"],
                          ["SQLite database", "Stores medication data locally and reliably"],
                        ].map(([title, body]) => (
                          <div key={title} className="rounded-2xl border border-white/70 bg-white/80 p-4">
                            <p className="text-sm font-medium text-slate-950">{title}</p>
                            <p className="mt-2 text-xs leading-6 text-slate-600">{body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="absolute -right-2 top-8 hidden rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_18px_50px_rgba(15,23,42,0.1)] backdrop-blur-xl md:block">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Tech</p>
                    <p className="mt-2 text-sm text-slate-700">Voice + storage + tracking</p>
                  </div>
                </div>

                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-sm leading-7 text-slate-600">{project.summary}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 bg-white/75 px-3 py-1.5 text-xs text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-3">
                    {project.highlights.map((highlight, index) => (
                      <div key={highlight} className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                          {index === 0 ? <BrainCircuit className="h-4 w-4" /> : index === 1 ? <Database className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                        </span>
                        <p className="text-sm text-slate-700">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <CtaButton href="#contact">Discuss the project</CtaButton>
                    <CtaButton href="#" variant="secondary" disabled>
                      Live demo placeholder
                    </CtaButton>
                  </div>
                </div>
              </div>
              </GlassCard>
            </TiltCard>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="grid gap-6">
            <GlassCard>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Why it stands out</p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-sky-500" />
                  Designed as a calm reminder system rather than a noisy utility app.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-violet-500" />
                  Uses AI voice interaction to make guidance feel more natural and supportive.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                  Keeps medication tracking and reminders easy to scan on mobile screens.
                </li>
              </ul>
            </GlassCard>

            <GlassCard>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Project surface</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {["Voice-first UX", "Local persistence", "Reminder logic", "Medication logs"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-sm text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
