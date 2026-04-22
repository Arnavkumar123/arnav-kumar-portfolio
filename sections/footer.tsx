"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, site } from "@/utils/site-data";

const socials = [
  { label: "LinkedIn", icon: Linkedin, href: site.linkedin },
  { label: "Email", icon: Mail, href: `mailto:${site.email}` },
  { label: "GitHub", icon: Github, href: "#" },
];

export function Footer() {
  return (
    <footer className="section-shell pb-10 pt-6">
      <div className="flex flex-col gap-6 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-950">{site.name}</p>
          <p className="mt-2 text-sm text-slate-500">{site.title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full border border-slate-200 bg-white/75 px-4 py-2 text-sm text-slate-600 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600 transition-all duration-300 hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950"
              >
                <Icon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                {social.label}
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
