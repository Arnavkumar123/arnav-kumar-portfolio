"use client";

import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import { certifications } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const iconMap = [GraduationCap, Award, BadgeCheck];

export function Certifications() {
  return (
    <section className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Certifications"
          title="Proof of continuous learning, not just a resume checkbox."
          lead="I like pairing practical project experience with certifications that keep my foundations current."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {certifications.map((cert, index) => {
          const Icon = iconMap[index] ?? Award;

          return (
            <Reveal key={cert.name} delay={index * 0.07}>
              <GlassCard className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{cert.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Structured learning that supports practical development work and sharpens how I approach delivery.
                </p>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

