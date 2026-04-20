"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";
import { site, socialLinks } from "@/utils/site-data";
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

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputBase =
    "w-full rounded-2xl border border-white/10 bg-slate-950/[0.55] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/40 focus:bg-slate-950/75 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.08)]";

  return (
    <section id="contact" className="section-shell py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="A modern contact area that feels easy to use and worth responding to."
          lead="If you want to discuss product work, internships, freelance, or full-time roles, this is the fastest way to reach me."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <GlassCard className="h-full">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Reach out</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Let’s build something recruiters remember.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              I’m reachable via email, phone, and social links. If the opportunity fits, I’ll respond with the same
              level of care I put into the portfolio.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/10"
              >
                <Mail className="h-4 w-4 text-cyan-200" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/10"
              >
                <Phone className="h-4 w-4 text-cyan-200" />
                {site.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="#" variant="secondary" disabled>
                LinkedIn
              </CtaButton>
              <CtaButton href="#" variant="secondary" disabled>
                GitHub
              </CtaButton>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {socialLinks.map((link) => (
                <div key={link.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
                  {link.label} profile placeholder
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="h-full">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Message</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Send a quick note</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                <Send className="h-5 w-5" />
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="name">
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
                      className="mt-2 text-xs text-rose-300"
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
                <label className="mb-2 block text-sm text-slate-300" htmlFor="email">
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
                      className="mt-2 text-xs text-rose-300"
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
                <label className="mb-2 block text-sm text-slate-300" htmlFor="message">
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
                      className="mt-2 text-xs text-rose-300"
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-cyan-100"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
                <p className="text-sm text-slate-400">This opens your email client after validation.</p>
              </div>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    Your message is ready to send. Your default mail app should open now.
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
