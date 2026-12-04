"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import { EXPERIENCE_DATA } from "@/lib/portfolio-data";

const LIGHTHOUSE_METRICS = [
  { label: "Performance", score: 100 },
  { label: "Accessibility", score: 100 },
  { label: "Best practices", score: 100 },
  { label: "SEO", score: 100 },
];

const WEB_VITALS = [
  { label: "LCP", value: "0.8 s" },
  { label: "CLS", value: "0.00" },
  { label: "INP", value: "40 ms" },
];

function ScoreRing({ label, score }: { label: string; score: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let curr = 60;
    const timer = setInterval(() => {
      curr += 4;
      if (curr >= score) {
        setCount(score);
        clearInterval(timer);
      } else {
        setCount(curr);
      }
    }, 22);
    return () => clearInterval(timer);
  }, [inView, score]);

  return (
    <div
      ref={ref}
      className="glass-card glass-card-hover flex flex-col items-center justify-center rounded-2xl p-6 text-center"
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#10B981]/50 bg-[#10B981]/10 shadow-[0_0_24px_-6px_rgba(16,185,129,0.6)]">
        <span className="font-heading text-2xl font-bold text-[#10B981] tabular-nums">
          {count}
        </span>
      </div>
      <p className="mt-4 font-mono text-xs font-medium text-[#FAFAFA]">
        {label}
      </p>
    </div>
  );
}

export default function PerformanceAndExperience() {
  return (
    <>
      {/* Performance Section (Matches Reference Lighthouse Showcase) */}
      <section className="border-b border-white/8 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
                {"// lighthouse, every launch"}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                Fast is a feature.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                Every storefront and web application is tuned for crisp Core Web
                Vitals, clean semantic markup, structured JSON-LD SEO, and zero
                layout shift.
              </p>
            </motion.div>

            {/* Web Vitals Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="grid grid-cols-3 gap-3 lg:col-span-5"
            >
              {WEB_VITALS.map((vital) => (
                <div
                  key={vital.label}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-1 font-mono text-[11px] text-[#A1A1AA]">
                    <Gauge className="h-3 w-3 text-[#6366F1]" />
                    <span>{vital.label}</span>
                  </div>
                  <p className="mt-1 font-heading text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                    {vital.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {LIGHTHOUSE_METRICS.map((metric) => (
              <ScoreRing
                key={metric.label}
                label={metric.label}
                score={metric.score}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section
        id="experience"
        className="border-b border-white/8 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
              {"// experience"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              4+ years shipping production software.
            </h2>
          </motion.div>

          <div className="relative pl-6 sm:pl-10">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ originY: 0 }}
              className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#6366F1] via-[#10B981]/60 to-white/10 sm:left-4"
            />

            <div className="space-y-8">
              {EXPERIENCE_DATA.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#09090B] sm:-left-[32px] ${
                      idx === 0
                        ? "bg-[#6366F1] shadow-[0_0_16px_rgba(99,102,241,0.9)]"
                        : "bg-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.75)]"
                    }`}
                  >
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-45 ${
                        idx === 0 ? "bg-[#6366F1]" : "bg-[#10B981]"
                      }`}
                    />
                  </span>

                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6 sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-start">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#6366F1]">
                          <Briefcase className="h-3 w-3" />
                          {item.role}
                        </span>
                        <h3 className="mt-3 font-heading text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                          {item.company}
                        </h3>
                      </div>

                      <div className="flex flex-col gap-1.5 font-mono text-xs text-[#A1A1AA] sm:items-end">
                        <span className="inline-flex items-center gap-1.5 text-[#10B981]">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/8 bg-[#09090B]/70 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
