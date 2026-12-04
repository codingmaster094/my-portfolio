"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS, SERVICES_DATA } from "@/lib/portfolio-data";

export default function ServicesAndProcess() {
  return (
    <>
      {/* Services Section (01 - 04 Editorial Rows) */}
      <section
        id="services"
        className="border-b border-white/8 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
                {"// services"}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                Four ways I can help.
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981] transition-colors hover:text-[#FAFAFA]"
            >
              <span>Discuss a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {SERVICES_DATA.map((service, idx) => (
              <motion.a
                key={service.num}
                href="#contact"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-white/[0.02] sm:px-4 md:grid-cols-12"
              >
                <div className="flex items-center gap-5 md:col-span-5">
                  <span className="font-mono text-sm font-semibold text-[#6366F1]">
                    {service.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#FAFAFA] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#A1A1AA] md:col-span-5">
                  {service.detail}
                </p>

                <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                  <span className="rounded-full border border-white/10 bg-[#111114] px-3 py-1 font-mono text-xs text-[#10B981]">
                    {service.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA]" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section (4-Column Grid) */}
      <section className="border-b border-white/8 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
              {"// how I work"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              Small steps, shipped fast and clean.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#6366F1]">
                      {step.num}
                    </span>
                    <span className="rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#10B981]">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold text-[#FAFAFA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-[#6366F1]/50 via-[#10B981]/40 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
