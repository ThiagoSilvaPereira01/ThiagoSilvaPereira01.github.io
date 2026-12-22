"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (h <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / h) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-1.5 bottom-0 z-50 hidden w-[2px] sm:block"
      style={{ backgroundColor: "color-mix(in srgb, var(--border) 60%, transparent)" }}
    >
      <div
        className="w-full transition-[height] duration-75 ease-out"
        style={{
          height: `${progress}%`,
          backgroundColor: "var(--accent)",
        }}
      />
    </div>
  );
}
