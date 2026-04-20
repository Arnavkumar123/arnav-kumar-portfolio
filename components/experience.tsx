"use client";

import { Code2, Github, Sparkles, TestTube2 } from "lucide-react";
import { experience } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const iconMap = [Code2, Github, TestTube2];

export function Experience() {
  return (
    <section id="experience" className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of hands-on work, debugging discipline, and delivery-focused collaboration."
          lead="Each role sharpened my ability to review code, ship features, and keep quality high under real product constraints."
        />
      </Reveal>

      <div className="mt-12 relative">
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-400/50 via-white/20 to-transparent md:left-1/2 md:-translate-x-1/2" />
        <div className="grid gap-6">
          {experience.map((item, index) => {
            const Icon = iconMap[index] ?? Sparkles;
            const isLeft = index % 2 === 0;

            return (
              <Reveal key={item.company} delay={index * 0.08}>
                <div className={`grid gap-5 md:grid-cols-2 ${isLeft ? "md:[&>*:first-child]:pr-10" : "md:[&>*:last-child]:pl-10"}`}>
                  <div className={isLeft ? "md:col-start-1" : "md:col-start-2 md:row-start-1"}>
                    <GlassCard className="relative">
                      <div className="absolute left-5 top-6 hidden h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_0_8px_rgba(34,211,238,0.12)] md:block" />
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-xl font-semibold text-white">{item.company}</h3>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                              {item.years}
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-cyan-200">{item.title}</p>
                          <p className="mt-4 text-sm leading-7 text-slate-300">{item.summary}</p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>

                  <div className="hidden md:block" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
