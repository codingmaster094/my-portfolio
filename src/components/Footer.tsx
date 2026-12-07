"use client";

import { ArrowRight, Mail, Phone } from "lucide-react";
import { PROFILE_DATA } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="relative z-0 border-t border-white/10 bg-[#070709] py-16 sm:py-20 md:sticky md:bottom-0">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 6 Cols: Reference Footer CTA */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#10B981]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              {"// available for full stack & shopify roles"}
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              Got a project or role to build?
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.9)] transition-colors hover:bg-[#5558E6]"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
              >
                <Mail className="h-3.5 w-3.5 text-[#6366F1]" />
                <span>{PROFILE_DATA.email}</span>
              </a>
            </div>
          </div>

          {/* Right 6 Cols: 3 Columns (Sections, Live Work, Direct) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                Sections
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <li>
                  <a href="#work" className="hover:text-[#FAFAFA]">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#FAFAFA]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#stack" className="hover:text-[#FAFAFA]">
                    The Stack
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[#FAFAFA]">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#FAFAFA]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FAFAFA]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                Live Work
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <li>
                  <a
                    href="https://ktc-b-wing.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAFAFA]"
                  >
                    KTC B-Wing
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ellitee.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAFAFA]"
                  >
                    Ellitee Store
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.underpinningslingerie.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAFAFA]"
                  >
                    Underpinnings Lingerie
                  </a>
                </li>
                <li>
                  <a
                    href="/Dipak_Gawale_Resume.pdf"
                    download="Dipak_Gawale_Resume.pdf"
                    className="hover:text-[#FAFAFA]"
                  >
                    Download CV
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                Studio
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <li>{PROFILE_DATA.location}</li>
                <li>
                  <a
                    href={`tel:+91${PROFILE_DATA.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#FAFAFA]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{PROFILE_DATA.phone}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#FAFAFA]">
            <span>dipak</span>
            <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
            <span>dev</span>
          </div>

          <p className="font-mono text-[11px] text-[#A1A1AA]">
            © 2026 {PROFILE_DATA.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
