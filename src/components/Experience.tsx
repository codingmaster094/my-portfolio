"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_DATA } from "@/lib/portfolio-data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#6366F1]">
            02 / Career Trajectory
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
            4+ years delivering full-stack web platforms, custom Shopify e-commerce architectures,
            and AI-accelerated engineering workflows.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Animated Timeline Vertical Line */}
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
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.14 }}
                className="relative"
              >
                {/* Pulsing Timeline Node */}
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
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full blur-3xl ${
                      idx === 0 ? "bg-[#6366F1]/10" : "bg-[#10B981]/10"
                    }`}
                  />
                  <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6366F1]">
                          <Briefcase className="h-3 w-3" />
                          {item.role}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-heading text-xl font-bold text-[#FAFAFA] sm:text-2xl">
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

                  {/* Bullet Points */}
                  <ul className="mt-5 space-y-3">
                    {item.bullets.map((bullet, bIdx) => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: 0.1 + bIdx * 0.06 }}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Stack Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ y: -2, scale: 1.04 }}
                        className="rounded-md border border-white/8 bg-[#09090B]/70 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#6366F1]/40 hover:text-[#FAFAFA]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
