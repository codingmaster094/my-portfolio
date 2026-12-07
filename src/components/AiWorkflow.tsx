"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  GraduationCap,
  Award,
  Sparkles,
  Wrench,
} from "lucide-react";
import { AI_WORKFLOW_DATA } from "@/lib/portfolio-data";
export default function AiWorkflow() {
  return (
    <section
      id="ai-workflow"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-
      4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}   
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#6366F1]">
            04 / Leverage &amp; Foundation
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            AI Coding Workflow &amp; Education
          </h2>
        </motion.div>

        {/* 2-Column Bento */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: AI-Driven Engineering Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-3 py-1 font-mono text-xs font-medium text-[#6366F1]">
                  <Bot className="h-3.5 w-3.5" />
                  <span>AI-Driven Engineering Workflow</span>
                </div>
                <Sparkles className="h-5 w-5 text-[#10B981]" />
              </div>

              <h3 className="mt-5 font-heading text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                10x Delivery with Contextual AI Tooling
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Combining human architectural rigor with AI-native development
                environments to ship cleaner, faster, and well-tested production code.
              </p>

              <div className="mt-6 space-y-4">
                {AI_WORKFLOW_DATA.tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="rounded-xl border border-white/8 bg-[#09090B]/75 p-4 transition-colors hover:border-[#6366F1]/35"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Cpu
                          className={`h-4 w-4 animate-pulse ${
                            index === 0 ? "text-[#6366F1]" : "text-[#10B981]"
                          }`}
                        />
                        <h4 className="font-heading text-base font-semibold text-[#FAFAFA]">
                          {tool.name}
                        </h4>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                          index === 0
                            ? "bg-[#6366F1]/15 text-[#6366F1]"
                            : "bg-[#10B981]/15 text-[#10B981]"
                        }`}
                      >
                        {tool.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {tool.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 font-mono text-xs text-[#A1A1AA]">
              <span>Workflow Focus</span>
              <span className="text-[#10B981]">
                Rapid Prototyping • Refactoring • Root-Cause Debugging
              </span>
            </div>
          </motion.div>

          {/* Card 2: Education & Core Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-3 py-1 font-mono text-xs font-medium text-[#10B981]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education &amp; Core Competencies</span>
                </div>
                <Award className="h-5 w-5 text-[#6366F1]" />
              </div>

              {/* Education Block */}
              <div className="mt-5 rounded-xl border border-white/8 bg-[#09090B]/75 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
                      Education
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#FAFAFA]">
                      {AI_WORKFLOW_DATA.education.institution}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#6366F1]">
                      {AI_WORKFLOW_DATA.education.trade}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#111114] text-[#A1A1AA]">
                    <Wrench className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {AI_WORKFLOW_DATA.education.detail}
                </p>
              </div>

              {/* Core Competencies */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                  Core Competencies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {AI_WORKFLOW_DATA.competencies.map((competency) => (
                    <motion.span
                      key={competency}
                      whileHover={{ y: -2, scale: 1.04 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="cursor-default rounded-xl border border-white/10 bg-[#09090B]/85 px-3.5 py-2 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#6366F1]/45 hover:bg-[#6366F1]/10"
                    >
                      {competency}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            <blockquote className="mt-6 border-t border-white/8 pt-4 text-xs italic leading-relaxed text-[#A1A1AA]">
              &ldquo;Committed to clean architecture, measurable storefront
              performance, and continuous technical growth.&rdquo;
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
