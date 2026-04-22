"use client";

import { motion } from "framer-motion";
import { Brain, GraduationCap, Sparkles, Zap } from "lucide-react";
import { site } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const values = [
  {
    icon: Sparkles,
    title: "Thoughtful UI",
    text: "I like making interfaces feel calm, tactile, and easy to understand at a glance.",
  },
  {
    icon: Brain,
    title: "Practical learning",
    text: "I learn fastest when I can connect theory to something real that a user can touch.",
  },
  {
    icon: Zap,
    title: "Momentum",
    text: "I prefer steady progress, clear structure, and small improvements that add up quickly.",
  },
];

export function About() {
  return (
    <section id="about" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="A short bio with a product-minded edge."
          lead="Here’s the quick version of the resume story: a curious MCA student, a science graduate, and someone who enjoys building software that feels polished, useful, and human."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
        <div data-reveal>
          <Reveal>
            <GlassCard className="h-full">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-700">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{site.location}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">{site.name}</h3>
                </div>
              </div>
              <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">{site.bio}</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "MCA, KIIT University - 2026",
                  "BSc Chemistry, Utkal University - 2024",
                  "Smartnex Technologies internship",
                  "Youth Red Cross leadership experience",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="grid gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div key={value.title} data-reveal>
                <Reveal delay={index * 0.08}>
                  <GlassCard className="flex h-full items-start gap-4">
                    <motion.div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg"
                      whileHover={{ rotate: 5, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-950">{value.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{value.text}</p>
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
