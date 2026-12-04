"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowRight,
  Mail,
  Terminal,
  Layers,
  Sparkles,
  Code2,
  Cpu,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { PROFILE_DATA } from "@/lib/portfolio-data";

const statIcons = [Code2, Layers, Sparkles];

const MARQUEE_STACK = [
  "React.js",
  "Next.js App Router",
  "TypeScript",
  "Node.js",
  "MongoDB Atlas",
  "Shopify Liquid",
  "Metafields & Metaobjects",
  "JSON-LD SEO",
  "Cursor AI",
  "Antigravity",
  "Claude",
];

const HERO_WORDS = PROFILE_DATA.name.split(" ");

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Interactive cursor spotlight tracking (Linear / Vercel style)
  const mouseX = useMotionValue(500);
  const mouseY = useMotionValue(260);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(99, 102, 241, 0.16), rgba(16, 185, 129, 0.05) 45%, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/8 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{ background: spotlightBg }}
      />

      {/* Ambient Breathing Aurora Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.28, 0.4, 0.28],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[-180px] left-1/2 -z-10 h-[520px] w-[920px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(99, 102, 241, 0.45) 0%, rgba(16, 185, 129, 0.15) 45%, transparent 72%)",
        }}
      />

      {/* Tech Grid + Animated Traveling Light Beams */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 -z-20 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_82%)]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: "-20%", opacity: 0 }}
        animate={{ x: "120%", opacity: [0, 0.7, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          repeatDelay: 2.5,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-[144px] left-0 -z-10 h-px w-56 bg-gradient-to-r from-transparent via-[#6366F1] to-transparent"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: "120%", opacity: 0 }}
        animate={{ x: "-20%", opacity: [0, 0.6, 0] }}
        transition={{
          duration: 6.5,
          delay: 1.5,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[140px] left-0 -z-10 h-px w-64 bg-gradient-to-r from-transparent via-[#10B981] to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Intro & CTAs */}
          <div className="lg:col-span-7">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              </span>
              <span className="font-mono text-xs font-medium text-[#10B981]">
                {PROFILE_DATA.statusBadge}
              </span>
            </motion.div>

            {/* Kinetic Per-Letter Name Animation + Signature Beam */}
            <div className="relative inline-block">
              <h1
                aria-label={PROFILE_DATA.name}
                className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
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
                              rotateX: 50,
                              filter: "blur(10px)",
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
                                stiffness: 460,
                                damping: 16,
                              },
                            }}
                            transition={{
                              duration: 0.5,
                              delay: 0.06 + globalIdx * 0.032,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`inline-block cursor-default select-none ${
                              isLast
                                ? "animate-text-shimmer bg-gradient-to-r from-[#818CF8] via-[#FAFAFA] to-[#10B981] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(99,102,241,0.35)]"
                                : "animate-text-shimmer bg-gradient-to-r from-[#FAFAFA] via-[#C7D2FE] to-[#FAFAFA] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,255,255,0.12)]"
                            }`}
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                  );
                })}
              </h1>

              {/* Animated Glowing Signature Underline */}
              <div className="relative mt-2.5 h-[3px] w-full max-w-[340px] overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ originX: 0 }}
                  className="h-full w-full bg-gradient-to-r from-[#6366F1] via-[#818CF8] to-[#10B981]"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    repeatDelay: 1.2,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                />
              </div>
            </div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 font-mono text-sm font-medium tracking-wide text-[#6366F1] sm:text-base"
            >
              {PROFILE_DATA.role}
            </motion.p>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {PROFILE_DATA.bio}
            </motion.p>

            {/* Action Buttons with Sweeping Shimmer CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.85)] transition-shadow hover:shadow-[0_0_36px_-2px_rgba(99,102,241,0.95)]"
              >
                {/* Light sheen sweep */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10">View Projects</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#111114]/90 px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-white/25 hover:bg-white/5"
              >
                <Mail className="h-4 w-4 text-[#A1A1AA]" />
                <span>Contact Me</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Floating Border-Beam Live Stack Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-2xl p-[1px]"
            >
              {/* Rotating Conic Border Beam */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-[60%] -z-10"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg 260deg, #6366F1 310deg, #10B981 350deg, transparent 360deg)",
                }}
              />

              <div className="relative rounded-[15px] border border-white/8 bg-[#0C0C0F]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                {/* Terminal Window Top Bar */}
                <div className="flex items-center justify-between border-b border-white/8 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/90" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                    <Terminal className="h-3 w-3 text-[#6366F1]" />
                    <span>dipak.config.ts</span>
                  </div>
                </div>

                {/* Live Config Code Block */}
                <div className="mt-4 space-y-2 font-mono text-xs leading-relaxed">
                  <p className="text-[#A1A1AA]">
                    <span className="text-[#6366F1]">export const</span>{" "}
                    <span className="text-[#FAFAFA]">engineer</span> = {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">experience:</span>{" "}
                    <span className="text-[#10B981]">&quot;4+ Years&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">core:</span>{" "}
                    <span className="text-[#FAFAFA]">
                      [&quot;Next.js&quot;, &quot;React&quot;, &quot;Node.js&quot;]
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">commerce:</span>{" "}
                    <span className="text-[#10B981]">
                      [&quot;Shopify Liquid&quot;, &quot;Metaobjects&quot;]
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">aiStack:</span>{" "}
                    <span className="text-[#818CF8]">
                      [&quot;Cursor&quot;, &quot;Antigravity&quot;, &quot;Claude&quot;]
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">location:</span>{" "}
                    <span className="text-[#FAFAFA]">
                      &quot;Surat, India&quot;
                    </span>
                  </p>
                  <p className="text-[#A1A1AA]">{"};"}</p>
                </div>

                {/* Animated Status Footer inside Card */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/8 pt-4">
                  <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-[#111114] px-3 py-2">
                    <Cpu className="h-3.5 w-3.5 text-[#6366F1]" />
                    <span className="font-mono text-[11px] text-[#FAFAFA]">
                      AI-Accelerated
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-[#111114] px-3 py-2">
                    <Zap className="h-3.5 w-3.5 text-[#10B981]" />
                    <span className="font-mono text-[11px] text-[#FAFAFA]">
                      99+ Perf Focus
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Quick Stats Row (3 Glass Cards with Staggered Spring Reveal) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PROFILE_DATA.quickStats.map((stat, index) => {
            const Icon = statIcons[index] ?? Code2;
            const isEmerald = stat.accent === "emerald";
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.55 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-base font-bold text-[#FAFAFA]">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                      {stat.sublabel}
                    </p>
                  </div>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      isEmerald
                        ? "border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]"
                        : "border-[#6366F1]/25 bg-[#6366F1]/10 text-[#6366F1]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Smooth Infinite Tech Marquee Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="relative mt-10 overflow-hidden rounded-xl border border-white/8 bg-[#111114]/60 py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
              <div
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]/80" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
