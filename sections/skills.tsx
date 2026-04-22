"use client";

import { motion } from "framer-motion";
import { Code2, DatabaseZap, Globe2, Sparkles, Layers3 } from "lucide-react";
import { skillGroups } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const colors = [
  "from-sky-500 via-cyan-400 to-teal-300",
  "from-violet-500 via-fuchsia-400 to-pink-300",
  "from-emerald-500 via-teal-400 to-cyan-300",
  "from-amber-500 via-orange-400 to-rose-300",
  "from-indigo-500 via-sky-400 to-cyan-300",
];

const iconMap = [Code2, Globe2, DatabaseZap, Layers3, Sparkles];

export function Skills() {
  return (
    <section id="skills" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="A clearer way to read the stack."
          lead="I’ve grouped the core skills into visual cards so the section scans like a premium dashboard instead of a plain list."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div data-reveal>
          <Reveal>
            <GlassCard className="relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(14,165,233,0.15),transparent_28%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.12),transparent_26%)]" />
            <div className="relative grid place-items-center py-8">
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-slate-200 bg-white/75 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <div className="absolute inset-4 rounded-full border border-slate-200" />
                <div className="absolute inset-0 rounded-full bg-sky-400/10 blur-3xl" />
                <div className="text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-sky-700" />
                  <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-500">Core Stack</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">Build • Learn • Iterate</p>
                </div>
              </div>
              <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {["Clean foundations", "Readable UI", "Reliable databases", "Practical problem solving"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[index] ?? Code2;

            return (
            <div data-reveal key={group.name}>
              <Reveal delay={index * 0.06}>
                <GlassCard className="h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Category</p>
                        <h3 className="mt-2 text-xl font-semibold text-slate-950">{group.name}</h3>
                      </div>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white/75 px-3 py-1 text-xs text-slate-600">
                      {group.level}%
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-center">
                    <div
                      className="relative flex h-28 w-28 items-center justify-center rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 180deg, rgba(14,165,233,0.96) 0%, rgba(139,92,246,0.96) 50%, rgba(15,23,42,0.08) 50%)",
                      }}
                    >
                      <div className="absolute inset-3 rounded-full border border-white/80 bg-white/90" />
                      <div className="relative text-center">
                        <p className="text-2xl font-semibold text-slate-950">{group.level}</p>
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">strength</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2 }}
                        className={`rounded-full border border-white/70 bg-gradient-to-r ${colors[index] ?? colors[0]} px-3 py-1.5 text-xs font-medium text-white shadow-sm`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
