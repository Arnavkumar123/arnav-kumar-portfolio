"use client";

import { BriefcaseBusiness, Sparkles } from "lucide-react";
import { experience } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

export function Experience() {
  return (
    <section id="experience" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="A simple timeline that shows how the work started to feel real."
          lead="The internship at Smartnex Technologies helped sharpen the practical side of development: collaboration, debugging discipline, and shipping with care."
        />
      </Reveal>

      <div className="mt-12 relative">
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-sky-400 via-violet-300 to-transparent md:left-1/2 md:-translate-x-1/2" />
        <div className="grid gap-8">
          {experience.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <Reveal key={item.company} delay={index * 0.08}>
                <div className={`grid gap-5 md:grid-cols-2 ${isLeft ? "md:[&>*:first-child]:pr-10" : "md:[&>*:last-child]:pl-10"}`}>
                  <div className={isLeft ? "md:col-start-1" : "md:col-start-2 md:row-start-1"}>
                    <GlassCard className="relative">
                      <div className="absolute left-5 top-6 hidden h-4 w-4 rounded-full bg-sky-500 shadow-[0_0_0_8px_rgba(14,165,233,0.12)] md:block" />
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
                          <BriefcaseBusiness className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-xl font-semibold text-slate-950">{item.company}</h3>
                            <span className="rounded-full border border-slate-200 bg-white/75 px-3 py-1 text-xs text-slate-600">
                              {item.period}
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-sky-700">{item.role}</p>
                          <p className="mt-4 text-sm leading-7 text-slate-600">{item.summary}</p>
                        </div>
                      </div>

                      <div className="mt-6 grid gap-3">
                        {item.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-slate-700"
                          >
                            <Sparkles className="h-4 w-4 text-sky-600" />
                            {point}
                          </div>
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
