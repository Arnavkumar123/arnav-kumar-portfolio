"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";

type TiltCardProps = React.PropsWithChildren<{
  className?: string;
}>;

export function TiltCard({ className, children }: TiltCardProps) {
  const [transform, setTransform] = useState("perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
    setTransform(`perspective(1200px) rotateX(${y}deg) rotateY(${x}deg) scale3d(1.02, 1.02, 1.02)`);
  }

  function handleLeave() {
    setTransform("perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  }

  return (
    <div
      className={cn("transition-shadow duration-200 ease-out will-change-transform", className)}
      style={{ transform }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}
