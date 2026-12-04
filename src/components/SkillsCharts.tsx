"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from "recharts";
import { BarChart3, Radar as RadarIcon, RefreshCw } from "lucide-react";
import type { SkillsApiResponse } from "@/types/portfolio";

interface TooltipPayloadItem {
  value?: number;
  payload?: {
    axis?: string;
    name?: string;
    focus?: string;
    years?: string;
    score?: number;
    proficiency?: number;
  };
}

function RadarCustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-white/12 bg-[#111114]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
      <p className="text-xs font-semibold text-[#FAFAFA]">{item.axis}</p>
      <p className="mt-1 font-mono text-xs text-[#6366F1]">
        Proficiency:{" "}
        <span className="font-bold text-[#10B981]">{item.score}%</span>
      </p>
    </div>
  );
}

function BarCustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-white/12 bg-[#111114]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold text-[#FAFAFA]">{item.name}</p>
        <span className="font-mono text-[11px] text-[#10B981]">
          {item.years}
        </span>
      </div>
      <p className="mt-1 text-[11px] text-[#A1A1AA]">{item.focus}</p>
      <p className="mt-1 font-mono text-xs text-[#6366F1]">
        Depth:{" "}
        <span className="font-bold text-[#FAFAFA]">{item.proficiency}%</span>
      </p>
    </div>
  );
}

const emptySubscribe = () => () => {};

export default function SkillsCharts() {
  const [data, setData] = useState<SkillsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const fetchSkills = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/skills", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to fetch skills metrics.");
      }
      const json = (await response.json()) as SkillsApiResponse;
      setData(json);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load skills data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const response = await fetch("/api/skills", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Failed to fetch skills metrics.");
        }
        const json = (await response.json()) as SkillsApiResponse;
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load skills data."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="stack" className="border-b border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Reference-Style 2-Column Stack Intro */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs font-medium tracking-wider text-[#6366F1]">
              {"// the stack"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              Proven tools, chosen on purpose.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-sm leading-relaxed text-[#A1A1AA] lg:col-span-5"
          >
            Live-fetched from{" "}
            <code className="font-mono text-xs text-[#10B981]">
              GET /api/skills
            </code>
            . Combining React &amp; Next.js frontend craft, Shopify Liquid
            architecture, MongoDB Atlas backends, and AI-assisted delivery.
          </motion.p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-card h-[390px] animate-pulse rounded-2xl p-6" />
            <div className="glass-card h-[390px] animate-pulse rounded-2xl p-6" />
          </div>
        )}

        {!loading && error && (
          <div className="glass-card flex flex-col items-center justify-center gap-3 rounded-2xl p-10 text-center">
            <p className="text-sm text-rose-400">{error}</p>
            <button
              type="button"
              onClick={() => void fetchSkills()}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-4 py-2 text-xs font-medium text-[#FAFAFA] hover:bg-white/5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Radar Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#FAFAFA]">
                      Core Engineering Proficiency
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">
                      5-axis competency distribution (0–100 scale)
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6366F1]/25 bg-[#6366F1]/10 text-[#6366F1]">
                    <RadarIcon className="h-4 w-4" />
                  </div>
                </div>

                <div className="h-[310px] w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart
                        cx="50%"
                        cy="50%"
                        outerRadius="72%"
                        data={data.radar}
                      >
                        <PolarGrid stroke="rgba(255,255,255,0.10)" />
                        <PolarAngleAxis
                          dataKey="shortLabel"
                          tick={{
                            fill: "#A1A1AA",
                            fontSize: 11,
                            fontFamily: "var(--font-jetbrains-mono)",
                          }}
                        />
                        <PolarRadiusAxis
                          angle={90}
                          domain={[0, 100]}
                          tick={false}
                          axisLine={false}
                        />
                        <Radar
                          name="Proficiency"
                          dataKey="score"
                          stroke="#6366F1"
                          strokeWidth={2.5}
                          fill="#6366F1"
                          fillOpacity={0.28}
                        />
                        <Tooltip content={<RadarCustomTooltip />} />
                      </RadarChart>
                    </ResponsiveContainer>
                  ) : null}
                </div>
              </motion.div>

              {/* Horizontal Bar Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#FAFAFA]">
                      Tech Stack Focus
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Production depth across primary platforms &amp; AI tools
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                </div>

                <div className="h-[310px] w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={data.stackFocus}
                        layout="vertical"
                        margin={{ top: 8, right: 24, left: 10, bottom: 8 }}
                      >
                        <defs>
                          <linearGradient
                            id="indigoToEmerald"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                          >
                            <stop offset="0%" stopColor="#6366F1" />
                            <stop offset="100%" stopColor="#10B981" />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          horizontal={false}
                          stroke="rgba(255,255,255,0.06)"
                        />
                        <XAxis
                          type="number"
                          domain={[0, 100]}
                          tick={{
                            fill: "#A1A1AA",
                            fontSize: 11,
                            fontFamily: "var(--font-jetbrains-mono)",
                          }}
                          axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                          tickLine={false}
                        />
                        <YAxis
                          type="category"
                          dataKey="name"
                          width={132}
                          tick={{
                            fill: "#FAFAFA",
                            fontSize: 12,
                            fontFamily: "var(--font-inter)",
                          }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(255,255,255,0.03)" }}
                          content={<BarCustomTooltip />}
                        />
                        <Bar
                          dataKey="proficiency"
                          radius={[0, 8, 8, 0]}
                          barSize={22}
                        >
                          {data.stackFocus.map((entry) => (
                            <Cell
                              key={entry.name}
                              fill="url(#indigoToEmerald)"
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : null}
                </div>
              </motion.div>
            </div>

            {/* Categorized Tool Pills */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.categories.map((category, idx) => {
                const isEmerald = category.accent === "emerald";
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    whileHover={{ y: -3 }}
                    className="glass-card glass-card-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isEmerald
                            ? "bg-[#10B981] shadow-[0_0_8px_#10B981]"
                            : "bg-[#6366F1] shadow-[0_0_8px_#6366F1]"
                        }`}
                      />
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                        {category.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.04 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="cursor-default rounded-full border border-white/10 bg-[#09090B]/85 px-3 py-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#6366F1]/50 hover:text-[#FAFAFA]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
