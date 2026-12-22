"use client";

import { useEffect, useRef, useState } from "react";

const phrasesPt = [
  "Full Stack .NET",
  "Next.js & React",
  "Clean Architecture",
  "Docker & AKS",
  "UX/UI & Produto",
];

const phrasesEn = [
  "Full Stack .NET",
  "Next.js & React",
  "Clean Architecture",
  "Docker & AKS",
  "UX/UI & Product",
];

export function SerifMarquee({ isEn }: { isEn: boolean }) {
  const [echoOffset, setEchoOffset] = useState(0);
  const lastY = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.max(-24, Math.min(24, (y - lastY.current) * 0.45));
      lastY.current = y;
      setEchoOffset(delta);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setEchoOffset(0), 140);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const list = isEn ? phrasesEn : phrasesPt;
  const track = [...list, ...list];

  return (
    <div
      className="relative overflow-hidden border-y py-8 select-none"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20"
        style={{
          background: "linear-gradient(to right, var(--bg), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20"
        style={{
          background: "linear-gradient(to left, var(--bg), transparent)",
        }}
      />

      {/* Ghost echo layer driven by scroll velocity */}
      <div
        aria-hidden="true"
        className="marquee-track pointer-events-none absolute inset-y-8 left-0 flex w-max items-center gap-12 transition-transform duration-150 ease-out"
        style={{
          opacity: Math.abs(echoOffset) > 0.5 ? 0.22 : 0.08,
          transform: `translateY(${echoOffset}px)`,
        }}
      >
        {track.map((phrase, idx) => (
          <span
            key={`ghost-${phrase}-${idx}`}
            className="font-serif-editorial italic text-4xl tracking-tight whitespace-nowrap sm:text-6xl"
            style={{ color: "var(--text)" }}
          >
            {phrase}
          </span>
        ))}
      </div>

      {/* Primary marquee layer */}
      <div className="marquee-track relative flex w-max items-center gap-12">
        {track.map((phrase, idx) => (
          <div key={`${phrase}-${idx}`} className="flex items-center gap-12">
            <span className="font-serif-editorial text-4xl font-semibold tracking-tight whitespace-nowrap sm:text-6xl">
              {phrase}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-600" />
          </div>
        ))}
      </div>
    </div>
  );
}
