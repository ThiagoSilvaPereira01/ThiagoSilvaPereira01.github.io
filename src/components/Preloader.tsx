"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.sessionStorage.getItem("ts_intro_done") === "1") {
      setHidden(true);
      return;
    }

    const duration = 1050;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.6);
      const val = Math.round(eased * 100);
      setPercent(val);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem("ts_intro_done", "1");
        setTimeout(() => setFading(true), 120);
        setTimeout(() => setHidden(true), 680);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white transition-all duration-500 ease-out"
      style={{
        opacity: fading ? 0 : 1,
        transform: fading ? "translateY(-16px)" : "translateY(0)",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="font-serif-editorial text-4xl font-semibold tracking-tight leading-[0.92] sm:text-5xl">
          <div>THIAGO</div>
          <div className="italic font-normal text-neutral-300">SILVA</div>
        </div>

        <div className="w-44 sm:w-52 space-y-2.5">
          <div className="h-[1.5px] w-full overflow-hidden bg-neutral-800">
            <div
              className="h-full bg-white transition-[width] duration-75 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-400">
            {percent}%
          </p>
        </div>
      </div>
    </div>
  );
}
