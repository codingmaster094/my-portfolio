"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills & Metrics", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "AI Workflow", href: "#ai-workflow" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/8 bg-[#09090B]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-[#09090B]/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#about"
          className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-[#FAFAFA]"
        >
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#6366F1] shadow-[0_0_12px_#6366F1] transition-transform group-hover:scale-110" />
          <span>DIPAK.DEV</span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-[#6366F1] to-[#10B981] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            href="/Dipak_B_Gawale_Resume.pdf"
            download="Dipak_B_Gawale_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111114] px-3.5 py-2 font-mono text-xs font-medium text-[#FAFAFA] transition-all hover:border-white/25 hover:bg-white/5"
          >
            <Download className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Download Resume</span>
          </motion.a>
          <motion.a
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_-4px_rgba(99,102,241,0.7)] transition-all hover:bg-[#5558E6] hover:shadow-[0_0_28px_-2px_rgba(99,102,241,0.9)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Hire Me</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111114] text-[#FAFAFA] transition-colors hover:bg-white/5 lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/8 bg-[#09090B]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#FAFAFA]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/8 pt-3 sm:flex-row">
                <a
                  href="/Dipak_B_Gawale_Resume.pdf"
                  download="Dipak_B_Gawale_Resume.pdf"
                  onClick={handleLinkClick}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#111114] px-4 py-2.5 font-mono text-xs font-medium text-[#FAFAFA]"
                >
                  <Download className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-gradient-to-r from-[#6366F1] via-[#818CF8] to-[#10B981]"
      />
    </header>
  );
}
