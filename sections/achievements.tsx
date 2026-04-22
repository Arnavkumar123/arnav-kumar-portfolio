"use client";

import { Award, BadgeCheck, ShieldCheck } from "lucide-react";
import { achievements } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const icons = [ShieldCheck, Award];

export function Achievements() {
  return (
    <section id="achievements" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Achievements"
          title="Community leadership and service, turned into visible proof points."
          lead="These moments help round out the portfolio by showing initiative beyond classroom work and software tasks."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {achievements.map((item, index) => {
          const Icon = icons[index] ?? BadgeCheck;

          return (
            <Reveal key={item.title} delay={index * 0.08}>
              <GlassCard className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
