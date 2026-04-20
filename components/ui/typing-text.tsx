"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  items: string[];
  className?: string;
};

export function TypingText({ items, className }: TypingTextProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = items[index % items.length];
    const speed = deleting ? 28 : 48;

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 900);
        return;
      }

      if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => (value + 1) % items.length);
        return;
      }

      setText((value) =>
        deleting ? current.slice(0, Math.max(0, value.length - 1)) : current.slice(0, value.length + 1),
      );
    }, speed);

    return () => window.clearTimeout(timer);
  }, [deleting, index, items, text]);

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan-300 align-middle" />
    </span>
  );
}

