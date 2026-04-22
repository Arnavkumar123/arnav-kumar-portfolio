"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

export function Education() {
  return (
    <section id="education" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Education"
          title="An academic timeline that adds depth to the profile."
          lead="The combination of an MCA and a science background shapes a balanced approach: structured thinking, analytical habits, and a willingness to learn by doing."
        />
      </Reveal>

      <div className="mt-12 relative">
        <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-sky-400 via-violet-300 to-transparent md:left-1/2 md:-translate-x-1/2" />
        <div className="grid gap-8">
          {education.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <Reveal key={item.school} delay={index * 0.08}>
                <div className={`grid gap-5 md:grid-cols-2 ${isLeft ? "md:[&>*:first-child]:pr-10" : "md:[&>*:last-child]:pl-10"}`}>
                  <div className={isLeft ? "md:col-start-1" : "md:col-start-2 md:row-start-1"}>
                    <GlassCard className="relative">
                      <div className="absolute left-6 top-6 hidden h-4 w-4 rounded-full bg-sky-500 shadow-[0_0_0_8px_rgba(14,165,233,0.12)] md:block" />
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-xl font-semibold text-slate-950">{item.degree}</h3>
                            <span className="rounded-full border border-slate-200 bg-white/75 px-3 py-1 text-xs text-slate-600">
                              {item.year}
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-sky-700">{item.school}</p>
                          <p className="mt-4 text-sm leading-7 text-slate-600">{item.note}</p>
                        </div>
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
