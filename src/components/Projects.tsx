"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Layers,
  ShoppingBag,
  Sparkles,
  Check,
  RefreshCw,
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
    <section
      id="projects"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#6366F1]">
              03 / Featured Work
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Key Production Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#A1A1AA]">
              Filtered dynamically via{" "}
              <code className="font-mono text-xs text-[#10B981]">
                GET /api/projects?category={activeCategory}
              </code>
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/8 bg-[#111114] p-1.5"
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
                  className={`relative rounded-lg px-4 py-2 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "text-[#FAFAFA]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#6366F1] shadow-[0_0_20px_-4px_rgba(99,102,241,0.75)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Loading Skeleton */}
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

        {/* Error State */}
        {!loading && error && (
          <div className="glass-card flex flex-col items-center justify-center gap-3 rounded-2xl p-10 text-center">
            <p className="text-sm text-rose-400">{error}</p>
            <button
              type="button"
              onClick={() => void loadProjects(activeCategory)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111114] px-4 py-2 text-xs font-medium text-[#FAFAFA] hover:bg-white/5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className={`grid grid-cols-1 gap-6 ${
                projects.length > 1 ? "lg:grid-cols-2" : "lg:max-w-3xl"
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
                    {/* Subtle Hover Accent Glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80 ${
                        isShopify ? "bg-[#10B981]/20" : "bg-[#6366F1]/25"
                      }`}
                    />

                    <div>
                      {/* Mini Browser Window Preview Header */}
                      <div className="mb-5 flex items-center justify-between rounded-xl border border-white/8 bg-[#09090B]/90 px-3.5 py-2">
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

                      {/* Top Meta Row */}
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
                          Role: {project.role}
                        </span>

                        <motion.a
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B]/80 px-3 py-1.5 font-mono text-xs font-medium text-[#FAFAFA] transition-all hover:border-[#6366F1]/60 hover:bg-[#6366F1]/15"
                        >
                          <span>Live Project</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#6366F1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#10B981]">
                        {project.subtitle}
                      </p>

                      {/* Summary */}
                      <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.summary}
                      </p>

                      {/* Key Metrics Pills */}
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

                      {/* Highlights */}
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

                    {/* Tech Stack Badges */}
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
  );
}
