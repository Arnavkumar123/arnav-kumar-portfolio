"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, Send, Linkedin, ArrowUpRight } from "lucide-react";
import { site } from "@/utils/site-data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { CtaButton } from "@/components/ui/cta-button";

type ContactState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof ContactState, string>>;

export function Contact() {
  const [form, setForm] = useState<ContactState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const subject = useMemo(
    () => encodeURIComponent(`Portfolio inquiry from ${form.name || "a recruiter"}`),
    [form.name],
  );

  function validate(nextForm: ContactState) {
    const nextErrors: FormErrors = {};

    if (!nextForm.name.trim()) nextErrors.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(nextForm.email)) nextErrors.email = "Please enter a valid email.";
    if (nextForm.message.trim().length < 20) nextErrors.message = "Tell me a little more about the opportunity.";

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      return;
    }

    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputBase =
    "w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-950 outline-none transition-all placeholder:text-slate-400 focus:border-sky-300 focus:bg-white focus:shadow-[0_0_0_4px_rgba(14,165,233,0.08)]";

  return (
    <section id="contact" className="section-shell py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="A contact section that feels as polished as the rest of the portfolio."
          lead="If you want to discuss internships, entry-level roles, freelance work, or a product idea, this is the cleanest way to reach me."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div data-reveal>
          <Reveal>
            <GlassCard className="h-full">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Reach out</p>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950">Let’s build something worth remembering.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              I’m reachable through email, phone, and LinkedIn. If the fit is right, I’ll respond with the same care
              that went into the portfolio itself.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950"
              >
                <Mail className="h-4 w-4 text-sky-600" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950"
              >
                <Phone className="h-4 w-4 text-sky-600" />
                {site.phone}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950"
              >
                <Linkedin className="h-4 w-4 text-sky-600" />
                LinkedIn profile
                <ArrowUpRight className="ml-auto h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href={`mailto:${site.email}`}>Email now</CtaButton>
              <CtaButton href={site.linkedin} external variant="secondary">
                Open LinkedIn
              </CtaButton>
            </div>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <GlassCard className="h-full">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Message</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950">Send a glowing note</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Send className="h-5 w-5" />
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label className="mb-2 block text-sm text-slate-700" htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  className={inputBase}
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Enter your name"
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      className="mt-2 text-xs text-rose-600"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-700" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  className={inputBase}
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="you@company.com"
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      className="mt-2 text-xs text-rose-600"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-700" htmlFor="message">
                  Project details
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={`${inputBase} resize-none`}
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  placeholder="Tell me about the role, product, or idea..."
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      className="mt-2 text-xs text-rose-600"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
                <p className="text-sm text-slate-500">This opens your default email app after validation.</p>
              </div>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    Your message is ready to send.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
