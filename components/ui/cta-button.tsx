import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 focus:ring-offset-0";

  const styles =
    variant === "primary"
      ? "bg-white text-slate-950 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_20px_60px_rgba(34,211,238,0.18)] hover:-translate-y-0.5 hover:bg-cyan-100"
      : "border border-white/[0.12] bg-white/5 text-white hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10";

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  const classes = cn(base, styles, className);

  if (disabled) {
    return (
      <span className={cn(classes, "cursor-not-allowed opacity-70")}>
        {content}
      </span>
    );
  }

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
