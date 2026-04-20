"use client";

import { motion } from "framer-motion";
import { Code2, Cloud, DatabaseZap, Globe2, Sparkles, Wrench } from "lucide-react";
import { skillGroups } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const orbitPoints = [
  { label: "Programming", angle: 10, icon: Code2 },
  { label: "Frontend", angle: 80, icon: Globe2 },
  { label: "Backend", angle: 155, icon: DatabaseZap },
  { label: "Cloud", angle: 235, icon: Cloud },
  { label: "Tools", angle: 305, icon: Wrench },
];

export function Skills() {
  return (
    <section id="skills" className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="An interactive stack view that feels more like a command center."
          lead="I like presenting skills with clarity and motion so the structure is easy to scan without feeling static."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal>
          <GlassCard className="relative min-h-[32rem] overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-[0.12]" />
            <div className="absolute inset-0 bg-radial-glow opacity-60" />
            <div className="relative flex h-full items-center justify-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] shadow-glow">
                <div className="absolute inset-4 rounded-full border border-white/10" />
                <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-3xl" />
                <div className="text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-cyan-200" />
                  <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-400">Core Stack</p>
                  <p className="mt-2 text-lg font-semibold text-white">Build • Ship • Iterate</p>
                </div>
              </div>

              {orbitPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.label}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${point.angle}deg) translateX(150px)`,
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 6 + (point.angle % 3), repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div
                        className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3"
                        style={{ transform: `rotate(-${point.angle}deg)` }}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-cyan-200">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">{point.label}</p>
                          <p className="text-xs text-slate-400">
                            {skillGroups.find((skill) => skill.name === point.label)?.items.join(" • ")}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.06}>
              <GlassCard className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Category</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{group.name}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {group.level}%
                  </span>
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${group.accent}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${group.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-slate-950/[0.55] px-3 py-1.5 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
