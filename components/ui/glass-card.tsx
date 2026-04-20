import { cn } from "@/utils/cn";

type GlassCardProps = React.PropsWithChildren<{
  className?: string;
}>;

export function GlassCard({ className, children }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel soft-ring rounded-3xl p-6 sm:p-7",
        className,
      )}
    >
      {children}
    </div>
  );
}

