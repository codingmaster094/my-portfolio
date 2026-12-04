"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROFILE_DATA } from "@/lib/portfolio-data";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const steps = 28;
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(current));
      }
    }, 32);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function IntroSection() {
  return (
    <section className="border-b border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left 7 Cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
              {"// what I do"}
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl sm:leading-[1.12]">
              I build websites &amp; web apps that load before your coffee
              cools.
            </h2>
          </motion.div>

          {/* Right 5 Cols: Copy + 2 Animated Counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              {PROFILE_DATA.summary}
            </p>

            {/* 2 Animated Counters (Matches Reference Intro Counters) */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-heading text-4xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                  <AnimatedCounter target={4} suffix="+" />
                </p>
                <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                  Years shipping production web
                </p>
              </div>
              <div>
                <p className="font-heading text-4xl font-bold tracking-tight text-[#10B981] sm:text-5xl">
                  <AnimatedCounter target={99} suffix="+" />
                </p>
                <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                  Target Lighthouse perf score
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
