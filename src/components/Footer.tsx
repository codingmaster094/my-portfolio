import { PROFILE_DATA } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          <span className="font-mono text-xs font-semibold tracking-wider text-[#FAFAFA]">
            {PROFILE_DATA.brand}
          </span>
          <span className="text-xs text-[#A1A1AA]">
            • {PROFILE_DATA.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
          <a href="#about" className="transition-colors hover:text-[#FAFAFA]">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-[#FAFAFA]">
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-[#FAFAFA]"
          >
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-[#FAFAFA]">
            Contact
          </a>
        </div>

        <p className="font-mono text-[11px] text-[#A1A1AA]">
          © 2026 {PROFILE_DATA.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
