"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  "> initializing dipak.dev runtime...",
  "> mounting next.js app router + react 19...",
  "> connecting mongodb atlas + shopify liquid...",
  "> ready — full stack & commerce engine online",
];

export default function BootPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const id = setTimeout(() => setVisible(false), 50);
      return () => clearTimeout(id);
    }

    let frame = 0;
    const totalFrames = 26;
    const interval = setInterval(() => {
      frame += 1;
      const pct = Math.min(100, Math.round((frame / totalFrames) * 100));
      setProgress(pct);
      if (frame >= totalFrames) {
        clearInterval(interval);
        setTimeout(() => setVisible(false), 180);
      }
    }, 36);

    return () => clearInterval(interval);
  }, []);

  const visibleLogs =
    progress < 30
      ? 1
      : progress < 60
        ? 2
        : progress < 90
          ? 3
          : 4;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-preloader"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.6, ease: [0.7, 0, 0.2, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] px-6 py-8 sm:px-10 sm:py-10"
        >
          {/* Glowing Scanline on Bottom Edge during Wipe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#6366F1] via-[#FAFAFA] to-[#10B981] shadow-[0_0_24px_#6366F1]"
          />

          {/* Top Bar */}
          <div className="flex items-center justify-between font-mono text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              <span className="tracking-wider text-[#FAFAFA]">dipak . dev</span>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
            >
              Skip →
            </button>
          </div>

          {/* Center Terminal Boot Logs */}
          <div className="mx-auto w-full max-w-2xl space-y-2.5 font-mono text-xs sm:text-sm">
            {BOOT_LOGS.slice(0, visibleLogs).map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={
                  i === visibleLogs - 1
                    ? "text-[#10B981]"
                    : "text-[#A1A1AA]"
                }
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Bottom Progress Counter + Bar */}
          <div className="w-full">
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-xs text-[#A1A1AA]">
                {"// booting portfolio"}
              </span>
              <span className="font-heading text-4xl font-bold tracking-tight text-[#FAFAFA] tabular-nums sm:text-6xl">
                {String(progress).padStart(3, "0")}
                <span className="text-[#6366F1]">%</span>
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#6366F1] to-[#10B981] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
