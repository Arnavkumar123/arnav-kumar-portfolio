"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";
import { navLinks, site } from "@/utils/site-data";
import { CtaButton } from "@/components/ui/cta-button";

export function Navbar() {
  return (
    <motion.header
      className="section-shell sticky top-5 z-40 pt-5"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="glass-panel-strong flex items-center justify-between rounded-full px-4 py-3 sm:px-5">
        <Link href="#" className="group flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.15] to-violet-400/10">
            <span className="absolute inset-0 rounded-full bg-cyan-300/10 blur-xl" />
            <Sparkles className="h-5 w-5 text-cyan-200 transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">{site.name}</p>
            <p className="text-xs text-slate-400">{site.title}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="mailto:kumararnav2004@gmail.com"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/10"
          >
            <span className="hidden md:inline">Open to connect</span>
            <span className="md:hidden">Connect</span>
          </Link>
          <CtaButton href="#contact" className="hidden md:inline-flex">
            Contact Me
          </CtaButton>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </motion.header>
  );
}
