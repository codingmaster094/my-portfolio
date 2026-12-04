"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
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
          ? "border-b border-white/8 bg-[#09090B]/88 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-[#09090B]/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark (Matches Reference "theo . marlow" dot spacing) */}
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-mono text-sm font-semibold tracking-tight text-[#FAFAFA]"
        >
          <span>dipak</span>
          <span className="inline-flex h-2 w-2 rounded-full bg-[#6366F1] shadow-[0_0_12px_#6366F1] transition-transform group-hover:scale-125" />
          <span>dev</span>
        </a>

        {/* Center Nav Links */}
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

        {/* Right Pill Availability Badge + Resume Download */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/Dipak_B_Gawale_Resume.pdf"
            download="Dipak_B_Gawale_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#111114]/80 px-3.5 py-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
          >
            <Download className="h-3.5 w-3.5 text-[#6366F1]" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#09090B]/70 px-4 py-2 font-mono text-xs font-medium text-[#FAFAFA] backdrop-blur-md transition-all hover:border-[#10B981]/50 hover:bg-[#111114]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span>Available • Surat, IN</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#111114] text-[#FAFAFA] transition-colors hover:bg-white/5 lg:hidden"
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
            <div className="mx-auto flex max-w-[1360px] flex-col gap-2 px-5 py-4 sm:px-8">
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
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/12 bg-[#111114] px-4 py-2.5 font-mono text-xs font-medium text-[#FAFAFA]"
                >
                  <Download className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Start a project →</span>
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
