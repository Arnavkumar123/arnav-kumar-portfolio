import { cn } from "@/utils/cn";

type BrandPillProps = {
  children: React.ReactNode;
  className?: string;
};

export function BrandPill({ children, className }: BrandPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-[0_8px_30px_rgba(2,8,23,0.25)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

