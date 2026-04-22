import { cn } from "@/utils/cn";

type BrandPillProps = {
  children: React.ReactNode;
  className?: string;
};

export function BrandPill({ children, className }: BrandPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-[0_8px_30px_rgba(15,23,42,0.08)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
