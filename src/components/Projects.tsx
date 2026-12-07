"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Layers,
  ShoppingBag,
  Sparkles,
  Check,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import type { PortfolioProject, ProjectCategory } from "@/types/portfolio";

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "shopify", label: "Shopify" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = useCallback(async (category: ProjectCategory) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/projects?category=${category}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error("Failed to load projects from API.");
      }
      const data = (await response.json()) as {
        projects: PortfolioProject[];
      };
      setProjects(data.projects);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load portfolio projects."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialOrFiltered() {
      try {
        const response = await fetch(
          `/api/projects?category=${activeCategory}`,
          { cache: "no-store" }
        );
        if (!response.ok) {
          throw new Error("Failed to load projects from API.");
        }
        const data = (await response.json()) as {
          projects: PortfolioProject[];
        };
        if (!cancelled) {
          setProjects(data.projects);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load portfolio projects."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchInitialOrFiltered();
    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  const handleCategoryChange = (category: ProjectCategory) => {
    if (category === activeCategory) return;
    setLoading(true);
    setError(null);
    setActiveCategory(category);
  };

  return (
    <>
      {/* Selected Work Section (2-Column Editorial Cards powered by /api/projects) */}
      <section
        id="work"
        className="border-b border-white/8 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
                {"// selected work"}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
                Projects shipped to production.
              </h2>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-[#111114] p-1.5"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active
                        ? "text-[#FAFAFA]"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-full bg-[#6366F1] shadow-[0_0_20px_-4px_rgba(99,102,241,0.75)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {loading && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {[0, 1].map((key) => (
                <div
                  key={key}
                  className="glass-card h-[440px] animate-pulse rounded-2xl p-6"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="glass-card flex flex-col items-center justify-center gap-3 rounded-2xl p-10 text-center">
              <p className="text-sm text-rose-400">{error}</p>
              <button
                type="button"
                onClick={() => void loadProjects(activeCategory)}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-4 py-2 text-xs font-medium text-[#FAFAFA] hover:bg-white/5"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {!loading && !error && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={`grid grid-cols-1 gap-6 ${
                  projects.length >= 3
                    ? "lg:grid-cols-3"
                    : projects.length === 2
                      ? "lg:grid-cols-2"
                      : "lg:max-w-3xl"
                }`}
              >
                {projects.map((project, pIdx) => {
                  const isShopify = project.category === "shopify";
                  const domainLabel = project.liveUrl
                    .replace(/^https?:\/\//, "")
                    .replace(/\/$/, "");

                  return (
                    <motion.article
                      key={project.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: pIdx * 0.08 }}
                      whileHover={{ y: -6 }}
                      className="glass-card glass-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-85 ${
                          isShopify ? "bg-[#10B981]/20" : "bg-[#6366F1]/25"
                        }`}
                      />

                      <div>
                        {/* Live Browser Preview Chrome + Project Screenshot */}
                        <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#09090B]/95">
                          <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2">
                            <div className="flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-rose-500/75" />
                              <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                              <span className="h-2 w-2 rounded-full bg-[#10B981]/80" />
                            </div>
                            <span className="truncate px-3 font-mono text-[11px] text-[#A1A1AA]">
                              {domainLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#10B981]">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                              LIVE
                            </span>
                          </div>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative block aspect-[16/9] w-full overflow-hidden bg-[#111114]"
                          >
                            <Image
                              src={project.image}
                              alt={`${project.title} preview`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 33vw"
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
                            />
                          </a>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                              isShopify
                                ? "border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]"
                                : "border-[#6366F1]/25 bg-[#6366F1]/10 text-[#6366F1]"
                            }`}
                          >
                            {isShopify ? (
                              <ShoppingBag className="h-3.5 w-3.5" />
                            ) : (
                              <Layers className="h-3.5 w-3.5" />
                            )}
                            {project.role}
                          </span>

                          <motion.a
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#09090B]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-[#FAFAFA] transition-all hover:border-[#6366F1]/60 hover:bg-[#6366F1]/15"
                          >
                            <span>Visit site</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#6366F1]" />
                          </motion.a>
                        </div>

                        <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#10B981]">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                          {project.summary}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-3">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-xl border border-white/8 bg-[#09090B]/70 px-3.5 py-2.5"
                            >
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                                {metric.label}
                              </p>
                              <p className="mt-0.5 font-mono text-xs font-semibold text-[#FAFAFA]">
                                {metric.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight.label}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                            >
                              <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                              <span>
                                <strong className="font-medium text-[#FAFAFA]">
                                  {highlight.label}:
                                </strong>{" "}
                                {highlight.detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/8 pt-5">
                        <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          <Sparkles className="h-3 w-3 text-[#6366F1]" />
                          <span>Tech Stack</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/8 bg-[#09090B]/85 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Featured Case Study Full-Width Showcase (Matches Reference Featured Case) */}
      <section className="relative overflow-hidden border-b border-white/8 py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, rgba(99, 102, 241, 0.18), rgba(16, 185, 129, 0.08) 45%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 -z-20 opacity-45"
        />

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl"
          >
            <span className="font-mono text-xs font-medium tracking-wider text-[#10B981]">
              {"// case study — KTC B-Wing"}
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              One centralized dashboard. Zero manual society chaos.
            </h2>

            {/* 4-Item Spec Row */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-white/10 py-6 sm:grid-cols-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Role
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                  Full Stack Lead
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Stack
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                  Next.js · MongoDB
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Auth
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#10B981]">
                  RBAC Admin / User
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Workflow
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#6366F1]">
                  Antigravity AI
                </p>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="https://ktc-b-wing.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.9)] transition-colors hover:bg-[#5558E6]"
              >
                <span>Visit ktc-b-wing.vercel.app</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.ellitee.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114]/90 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#10B981]/50 hover:bg-white/5"
              >
                <span>Inspect ellitee.com</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#10B981]" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
