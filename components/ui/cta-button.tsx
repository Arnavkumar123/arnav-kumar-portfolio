"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/utils/cn";

type CtaButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  disabled?: boolean;
  className?: string;
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  external = false,
  disabled = false,
  className,
}: CtaButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLSpanElement | null>(null);

  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:ring-offset-0";

  const styles =
    variant === "primary"
      ? "bg-slate-950 text-white shadow-[0_0_0_1px_rgba(15,23,42,0.04),0_18px_50px_rgba(14,165,233,0.18)] hover:-translate-y-0.5 hover:bg-slate-800"
      : "border border-slate-200 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-slate-950";

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  function handleMove(event: React.PointerEvent<HTMLAnchorElement | HTMLSpanElement>) {
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    node.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
  }

  function handleLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "translate3d(0, 0, 0)";
  }

  const classes = cn(base, styles, className);

  if (disabled) {
    return (
      <span
        ref={ref as React.RefObject<HTMLSpanElement>}
        className={cn(classes, "cursor-not-allowed opacity-70")}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {content}
      </span>
    );
  }

  if (external) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        target="_blank"
        rel="noreferrer"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {content}
      </a>
    );
  }

  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      className={classes}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {content}
    </a>
  );
}
