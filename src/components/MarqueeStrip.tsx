"use client";

import { MARQUEE_ITEMS } from "@/lib/portfolio-data";

export default function MarqueeStrip() {
  return (
    <section
      aria-label="Shipped stack and experience"
      className="relative overflow-hidden border-b border-white/8 bg-[#0B0B0E] py-6"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
            {"// shipped with & built for"}
          </span>
          <span className="font-mono text-[11px] text-[#10B981]">
            4+ yrs production
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap py-1">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-4"
            >
              <span className="font-heading text-lg font-semibold tracking-tight text-[#FAFAFA]/80 transition-colors hover:text-[#FAFAFA] sm:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
