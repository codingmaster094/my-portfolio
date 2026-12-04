"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Bot,
  Cpu,
  GraduationCap,
  Wrench,
} from "lucide-react";
import {
  AI_WORKFLOW_DATA,
  FAQ_DATA,
  PROFILE_DATA,
} from "@/lib/portfolio-data";

export default function AboutAndFaq() {
  return (
    <>
      {/* About & AI Coding Workflow Section (Matches Reference // whoami 2-Column Split) */}
      <section id="about" className="border-b border-white/8 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left 6 Cols: AI Workflow & Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-6"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/8 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#6366F1]">
                  <Bot className="h-4 w-4" />
                  {"// ai coding workflow"}
                </span>
                <span className="rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#10B981]">
                  Cursor · Antigravity · Claude
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {AI_WORKFLOW_DATA.tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="rounded-xl border border-white/8 bg-[#09090B]/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Cpu
                          className={`h-4 w-4 animate-pulse ${
                            index === 0 ? "text-[#6366F1]" : "text-[#10B981]"
                          }`}
                        />
                        <h3 className="font-heading text-base font-semibold text-[#FAFAFA]">
                          {tool.name}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[#A1A1AA]">
                        {tool.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {tool.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Education + Core Competencies */}
              <div className="mt-5 rounded-xl border border-white/8 bg-[#09090B]/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </span>
                    <h4 className="mt-1 font-heading text-base font-bold text-[#FAFAFA]">
                      {AI_WORKFLOW_DATA.education.institution}
                    </h4>
                    <p className="font-mono text-xs text-[#6366F1]">
                      {AI_WORKFLOW_DATA.education.trade}
                    </p>
                  </div>
                  <Wrench className="h-4 w-4 text-[#A1A1AA]" />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {AI_WORKFLOW_DATA.competencies.map((competency) => (
                    <span
                      key={competency}
                      className="rounded-full border border-white/10 bg-[#111114] px-3 py-1 font-mono text-[11px] text-[#FAFAFA]"
                    >
                      {competency}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right 6 Cols: Reference // whoami Bio + Metadata + Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
                {"// whoami"}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                Hi, I&apos;m Dipak.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {PROFILE_DATA.summary}
              </p>

              {/* 3 Metadata Blocks */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Based in
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                    Surat, Gujarat, IN
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Experience
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#10B981]">
                    4+ Years
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Focus
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                    Full Stack &amp; Shopify
                  </p>
                </div>
              </div>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.85)] transition-colors hover:bg-[#5558E6]"
                >
                  <span>Start a project</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="/Dipak_B_Gawale_Resume.pdf"
                  download="Dipak_B_Gawale_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114]/90 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-white/30 hover:bg-white/5"
                >
                  <Download className="h-4 w-4 text-[#10B981]" />
                  <span>Download CV</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Matches Reference 2-Column Static Q&A Layout) */}
      <section id="faq" className="border-b border-white/8 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left 4 Cols */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
                {"// faq"}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                Questions, answered.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Everything hiring managers and founders usually ask before we
                kick off a build or interview.
              </p>
            </motion.div>

            {/* Right 8 Cols: 6 Clean Static Q&A Rows */}
            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
              {FAQ_DATA.map((item, idx) => (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="py-6"
                >
                  <h3 className="font-heading text-lg font-semibold text-[#FAFAFA]">
                    {item.q}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.a}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
