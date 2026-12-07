"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowRight,
  GitBranch,
  Code2,
  ExternalLink,
  Terminal,
  Check,
  Sparkles,
} from "lucide-react";
import { HERO_TIMELINE_NODES, PROFILE_DATA } from "@/lib/portfolio-data";

const HERO_WORDS = PROFILE_DATA.name.split(" ");

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showCodeOverlay, setShowCodeOverlay] = useState(false);

  const activeNode = HERO_TIMELINE_NODES[activeIndex];

  // Auto-cycle hero monitor screen & git timeline nodes
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TIMELINE_NODES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  // Interactive cursor spotlight
  const mouseX = useMotionValue(540);
  const mouseY = useMotionValue(260);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(99, 102, 241, 0.16), rgba(16, 185, 129, 0.05) 45%, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const progressPercent =
    (activeIndex / (HERO_TIMELINE_NODES.length - 1)) * 100;

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100vh-80px)] overflow-hidden border-b border-white/8 pt-10 pb-14 sm:pt-14 sm:pb-16"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: spotlightBg }}
      />

      {/* Dynamic Screen-Spill Glow synced to active timeline node */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-35 blur-[130px] transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle at center, ${activeNode.accent}55 0%, rgba(16,185,129,0.12) 48%, transparent 72%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_82%)]"
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Row (Matches Reference Split Hero) */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Eyebrow + Kinetic Name + Outlined Display Line */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4 font-mono text-xs font-medium tracking-wide text-[#A1A1AA] sm:text-sm"
            >
              {PROFILE_DATA.heroEyebrow}
            </motion.p>

            {/* Kinetic Per-Letter Animated Name */}
            <h1
              aria-label={`${PROFILE_DATA.name} — Full Stack & Shopify`}
              className="font-heading text-4xl font-bold tracking-tight sm:text-6xl lg:text-[64px] lg:leading-[1.05]"
            >
              <span className="block">
                {HERO_WORDS.map((word, wordIdx) => {
                  const isLast = wordIdx === HERO_WORDS.length - 1;
                  const charOffset = HERO_WORDS.slice(0, wordIdx).join(" ").length;
                  return (
                    <span
                      key={`${word}-${wordIdx}`}
                      aria-hidden="true"
                      className="mr-3 inline-flex whitespace-nowrap sm:mr-4"
                    >
                      {word.split("").map((char, charIdx) => {
                        const globalIdx = charOffset + charIdx;
                        return (
                          <motion.span
                            key={`${char}-${globalIdx}`}
                            initial={{
                              opacity: 0,
                              y: 26,
                              rotateX: 45,
                              filter: "blur(8px)",
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              rotateX: 0,
                              filter: "blur(0px)",
                            }}
                            whileHover={{
                              y: -7,
                              scale: 1.14,
                              transition: {
                                type: "spring",
                                stiffness: 450,
                                damping: 16,
                              },
                            }}
                            transition={{
                              duration: 0.48,
                              delay: 0.08 + globalIdx * 0.028,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`inline-block cursor-default select-none ${
                              isLast
                                ? "animate-text-shimmer bg-gradient-to-r from-[#818CF8] via-[#FAFAFA] to-[#10B981] bg-clip-text text-transparent"
                                : "animate-text-shimmer bg-gradient-to-r from-[#FAFAFA] via-[#C7D2FE] to-[#FAFAFA] bg-clip-text text-transparent"
                            }`}
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                  );
                })}
              </span>

              {/* Outlined Display Sub-line (Matches Reference "-webkit-text-stroke" style) */}
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36 }}
                className="text-stroke-accent mt-1 block tracking-tight"
              >
                Full Stack &amp; Shopify.
              </motion.span>
            </h1>
          </div>

          {/* Right 5 Cols: Lead Copy + Dual Reference CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {PROFILE_DATA.bio}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.9)] transition-shadow hover:shadow-[0_0_36px_-2px_rgba(99,102,241,1)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10">Start a project</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114]/90 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-white/30 hover:bg-white/5"
              >
                <span>See the work</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Interactive Monitor Screen + Code Overlay (Reference .sx-screen engine) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 sm:mt-12"
        >
          <div
            className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0D0D11]/95 transition-shadow duration-1000"
            style={{
              boxShadow: `0 24px 80px -24px ${activeNode.accent}55, 0 0 0 1px rgba(255,255,255,0.06)`,
            }}
          >
            {/* Monitor Top Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#111114]/95 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/90" />
                <span className="ml-3 hidden font-mono text-xs text-[#A1A1AA] sm:inline">
                  {activeNode.domain}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowCodeOverlay((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    showCodeOverlay
                      ? "border-[#6366F1]/50 bg-[#6366F1]/20 text-[#FAFAFA]"
                      : "border-white/10 bg-[#09090B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  <Code2 className="h-3 w-3" />
                  <span>{showCodeOverlay ? "Preview View" : "Inspect Code"}</span>
                </button>
                <a
                  href={activeNode.href}
                  target={activeNode.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    activeNode.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#09090B] px-3 py-1 font-mono text-[11px] text-[#FAFAFA] transition-colors hover:border-[#6366F1]/60"
                >
                  <span>View case study</span>
                  <ExternalLink className="h-3 w-3 text-[#10B981]" />
                </a>
              </div>
            </div>

            {/* Active Screen Content */}
            <div className="relative min-h-[250px] p-5 sm:min-h-[280px] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeNode.id}-${showCodeOverlay ? "code" : "preview"}`}
                  initial={{ opacity: 0, y: 10, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
                >
                  {/* Left: Project / Stack Details */}
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: `${activeNode.accent}20`,
                          color: activeNode.accent,
                          border: `1px solid ${activeNode.accent}45`,
                        }}
                      >
                        <Sparkles className="h-3 w-3" />
                        {activeNode.category}
                      </span>
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        {activeNode.year}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
                      {activeNode.name}
                    </h2>

                    <ul className="mt-4 space-y-2.5">
                      {activeNode.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Live Project Screenshot or Interactive Terminal / Code Layer */}
                  <div className="lg:col-span-6">
                    {activeNode.image && !showCodeOverlay ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/12 bg-[#09090B] shadow-inner">
                        <Image
                          src={activeNode.image}
                          alt={`${activeNode.name} preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-white/10 bg-[#09090B]/95 p-4 font-mono text-xs leading-relaxed shadow-inner sm:p-5">
                        <div className="mb-3 flex items-center justify-between border-b border-white/8 pb-2.5 text-[11px] text-[#A1A1AA]">
                          <span className="inline-flex items-center gap-1.5">
                            <Terminal className="h-3.5 w-3.5 text-[#6366F1]" />
                            {showCodeOverlay
                              ? `src/modules/${activeNode.id}.ts`
                              : `runtime://${activeNode.domain}`}
                          </span>
                          <span className="text-[#10B981]">
                            {activeNode.lighthouse}
                          </span>
                        </div>
                        <pre className="overflow-x-auto text-[11.5px] leading-6 text-[#FAFAFA] sm:text-xs">
                          <code>{activeNode.codePreview.join("\n")}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Git Commit Timeline Slider (Matches Reference Role=Slider) */}
            <div className="border-t border-white/8 bg-[#09090B]/90 px-4 py-4 sm:px-6">
              {/* Commit Metadata Line */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA] sm:text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[#10B981]">
                    <GitBranch className="h-3.5 w-3.5" />
                    {activeNode.branch}
                  </span>
                  <span>·</span>
                  <span className="text-[#6366F1]">{activeNode.hash}</span>
                  <span>·</span>
                  <span className="text-[#FAFAFA]">
                    {activeNode.commitMessage}
                  </span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden text-[#A1A1AA] sm:inline">
                    {activeNode.domain}
                  </span>
                </div>
                <span className="rounded-md border border-white/10 bg-[#111114] px-2 py-0.5 text-[11px] text-[#10B981]">
                  {activeNode.lighthouse}
                </span>
              </div>

              {/* Interactive Timeline Rail */}
              <div
                role="slider"
                aria-label="Project timeline"
                aria-valuemin={0}
                aria-valuemax={HERO_TIMELINE_NODES.length - 1}
                aria-valuenow={activeIndex}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    setActiveIndex(
                      (prev) => (prev + 1) % HERO_TIMELINE_NODES.length
                    );
                  } else if (e.key === "ArrowLeft") {
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + HERO_TIMELINE_NODES.length) %
                        HERO_TIMELINE_NODES.length
                    );
                  }
                }}
                className="relative pt-2 pb-1 focus:outline-none"
              >
                {/* Rail Base + Active Fill */}
                <div className="relative h-[2px] w-full rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#10B981]"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>

                {/* 5 Interactive Nodes */}
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {HERO_TIMELINE_NODES.map((node, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="group relative flex flex-col items-start text-left focus:outline-none"
                      >
                        {/* Node Dot aligned over rail */}
                        <span
                          className={`-mt-[19px] mb-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#09090B] transition-all ${
                            isActive
                              ? "scale-125 bg-[#6366F1] ring-4 ring-[#6366F1]/25"
                              : idx < activeIndex
                                ? "bg-[#10B981]"
                                : "bg-white/25 group-hover:bg-white/60"
                          }`}
                        />
                        <span
                          className={`truncate font-mono text-[11px] transition-colors sm:text-xs ${
                            isActive
                              ? "font-semibold text-[#FAFAFA]"
                              : "text-[#A1A1AA] group-hover:text-[#FAFAFA]"
                          }`}
                        >
                          {node.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
