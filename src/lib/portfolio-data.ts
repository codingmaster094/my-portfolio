import type {
  PortfolioProject,
  SkillsApiResponse,
} from "@/types/portfolio";

export const PROFILE_DATA = {
  name: "Dipak Gawale",
  brand: "dipak . dev",
  role: "Full Stack Developer | React.js • Node.js • Next.js • Shopify",
  location: "Surat, Gujarat, India",
  statusBadge: "Available for Work • Surat, IN",
  heroEyebrow: "// Dipak Gawale — Full Stack & Shopify Developer, Surat",
  email: "gawaledipak109@gmail.com",
  phone: "+91 8160711253",
  phoneRaw: "8160711253",
  bio: "Results-driven Full Stack Developer with 4+ years of experience building scalable Next.js applications, custom Shopify storefronts from scratch, and AI-accelerated automation workflows.",
  summary:
    "Proficient in building scalable frontend interfaces with React.js & Next.js, robust backend systems using Node.js and Next.js API Routes, and end-to-end custom Shopify e-commerce solutions. Advanced power-user of AI-assisted development tools (Cursor, Antigravity, Claude) to accelerate feature implementation, optimize architecture, and enhance debugging accuracy.",
  quickStats: [
    {
      label: "4+ Years Experience",
      sublabel: "Production Web & E-Commerce",
      accent: "indigo" as const,
    },
    {
      label: "Full Stack & Shopify",
      sublabel: "Next.js • Node.js • Liquid",
      accent: "emerald" as const,
    },
    {
      label: "AI-Powered Dev Workflow",
      sublabel: "Cursor • Antigravity • Claude",
      accent: "indigo" as const,
    },
  ],
};

export interface HeroCommitNode {
  id: string;
  name: string;
  category: string;
  year: string;
  hash: string;
  branch: string;
  commitMessage: string;
  domain: string;
  href: string;
  lighthouse: string;
  accent: string;
  image?: string;
  codePreview: string[];
  highlights: string[];
}

export const HERO_TIMELINE_NODES: HeroCommitNode[] = [
  {
    id: "ktc-b-wing",
    name: "KTC B-Wing",
    category: "Full Stack App",
    year: "2025",
    hash: "c41e9a2",
    branch: "main",
    commitMessage: "feat: rbac dashboards & maintenance ledger",
    domain: "ktc-b-wing.vercel.app",
    href: "https://ktc-b-wing.vercel.app/",
    lighthouse: "LH 99",
    accent: "#6366F1",
    image: "/images/projects/ktc-b-wing.png",
    codePreview: [
      'export async function GET(req: NextRequest) {',
      '  const session = await verifyRBAC(req, "ADMIN");',
      '  const dues = await db.collection("maintenance").find();',
      '  return NextResponse.json({ dues, ok: true });',
      '}',
    ],
    highlights: [
      "Role-Based Admin & Resident Dashboards",
      "Automated Monthly Maintenance & Expense Tracking",
      "Next.js Route Handlers + MongoDB Atlas",
    ],
  },
  {
    id: "ellitee",
    name: "Ellitee Store",
    category: "Shopify Storefront",
    year: "2025",
    hash: "8f3b21d",
    branch: "main",
    commitMessage: "feat: custom liquid sections & json-ld seo",
    domain: "www.ellitee.com",
    href: "https://www.ellitee.com/",
    lighthouse: "LH 98",
    accent: "#10B981",
    image: "/images/projects/ellitee.jpg",
    codePreview: [
      '{% assign benefits = product.metafields.custom.ingredients.value %}',
      '{% for item in benefits %}',
      '  <div class="meta-card">{{ item.title }}</div>',
      '{% endfor %}',
      '<script type="application/ld+json">{{ schema }}</script>',
    ],
    highlights: [
      "Custom Shopify Theme Coded from Scratch",
      "Dynamic Metafields & Metaobjects Blocks",
      "Judge.me Reviews + JSON-LD Search Schema",
    ],
  },
  {
    id: "trio-spire",
    name: "Trio Spire",
    category: "Full Stack & Commerce",
    year: "2023–26",
    hash: "5d90a14",
    branch: "prod",
    commitMessage: "perf: optimize storefront & react api pipelines",
    domain: "trio-spire.systems",
    href: "#experience",
    lighthouse: "3 Yrs",
    accent: "#818CF8",
    codePreview: [
      'const pipeline = await optimizeStorefront({',
      '  framework: ["React.js", "Node.js", "Liquid"],',
      '  automation: ["Cursor", "Antigravity", "Claude"],',
      '  sla: "Zero critical regressions",',
      '});',
    ],
    highlights: [
      "Responsive Full-Stack React & Node.js Apps",
      "Custom Shopify Sections, Snippets & Templates",
      "AI-Assisted Workflows & Client Maintenance",
    ],
  },
  {
    id: "ai-workflow",
    name: "AI Workflow",
    category: "Automation Engine",
    year: "2026",
    hash: "a72c4e8",
    branch: "ai",
    commitMessage: "chore: contextual cursor + claude debug loop",
    domain: "dipak.dev/workflow",
    href: "#about",
    lighthouse: "10x",
    accent: "#10B981",
    codePreview: [
      'const workflow = {',
      '  ide: ["Cursor", "Antigravity"],',
      '  reasoning: "Claude Architecture & API Design",',
      '  output: "Tested TypeScript + Clean Edge Cases",',
      '};',
    ],
    highlights: [
      "Contextual Code Generation & Multi-File Refactoring",
      "Architectural Planning & API Contract Design",
      "Automated Edge-Case & Root-Cause Debugging",
    ],
  },
  {
    id: "underpinnings",
    name: "Underpinnings",
    category: "Shopify Scratch-to-End",
    year: "2025",
    hash: "3d7e4b1",
    branch: "main",
    commitMessage: "feat: scratch-to-end shopify theme & fit booking",
    domain: "www.underpinningslingerie.com",
    href: "https://www.underpinningslingerie.com/",
    lighthouse: "LH 98",
    accent: "#10B981",
    image: "/images/projects/underpinnings.jpg",
    codePreview: [
      '{% section "fit-consultation-banner" %}',
      '{% assign sizes = product.options_by_name["Size"].values %}',
      '{% render "inclusive-size-matrix", sizes: sizes %}',
      '{{ "storefront-core.js" | asset_url | script_tag }}',
    ],
    highlights: [
      "Complete Shopify Store Built from Scratch to Launch",
      "Inclusive Size Matrix (28A–54N) & Product Filtering",
      "Bra-Fitting Consultation Flows & Checkout Optimization",
    ],
  },
];

export const MARQUEE_ITEMS = [
  "KTC B-Wing",
  "Ellitee",
  "Underpinnings Lingerie",
  "Trio Spire IT",
  "Vasundhara Infotech",
  "Next.js App Router",
  "React.js",
  "Node.js",
  "MongoDB Atlas",
  "Shopify Liquid",
  "Metafields & Metaobjects",
  "Cursor AI",
  "Antigravity",
  "Claude",
];

export const SERVICES_DATA = [
  {
    num: "01",
    title: "Full-Stack Web Applications",
    subtitle: "Next.js • React.js • TypeScript • Tailwind CSS",
    detail:
      "End-to-end scalable web apps with clean UI architecture, role-based dashboards, and responsive performance.",
    tag: "App Router + SSR",
  },
  {
    num: "02",
    title: "Custom Shopify Storefronts",
    subtitle: "Liquid • Theme Sections • Metafields • Metaobjects",
    detail:
      "Bespoke high-converting Shopify themes coded from scratch with dynamic content blocks, Judge.me, and checkout polish.",
    tag: "E-Commerce",
  },
  {
    num: "03",
    title: "Backend APIs & Databases",
    subtitle: "Node.js • Next.js Route Handlers • MongoDB Atlas",
    detail:
      "Reliable RESTful APIs, third-party integrations, secure validation, and high-availability MongoDB schemas.",
    tag: "API + DB",
  },
  {
    num: "04",
    title: "Speed, SEO & AI Workflows",
    subtitle: "JSON-LD Schema • Core Web Vitals • Cursor & Claude",
    detail:
      "Performance audits, structured search metadata, and AI-accelerated automation routines to ship faster with fewer bugs.",
    tag: "99+ Perf",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    phase: "Day 1",
    title: "Discover",
    description:
      "Align on business goals, user roles, storefront requirements, and technical constraints with zero fluff.",
  },
  {
    num: "02",
    phase: "Week 1",
    title: "Architect",
    description:
      "Design the database schema, API routes, component tree, or Shopify Metafield structure before writing code.",
  },
  {
    num: "03",
    phase: "Build Sprint",
    title: "Build + AI",
    description:
      "Ship clean React, Next.js, Node.js, or Liquid modules using Cursor, Antigravity, and Claude for rapid iteration.",
  },
  {
    num: "04",
    phase: "Ship",
    title: "Launch & Tune",
    description:
      "Verify Core Web Vitals, JSON-LD SEO, mobile responsiveness, and edge-case debugging before going live.",
  },
];

export const FAQ_DATA = [
  {
    q: "What roles or projects are you available for?",
    a: "I am open to Full Stack Developer (React.js, Next.js, Node.js, MongoDB) and Shopify Developer roles, as well as select freelance storefront and web application builds.",
  },
  {
    q: "Do you build custom Shopify themes from scratch or just configure templates?",
    a: "I custom-code complete Shopify storefronts from scratch using Liquid, custom sections, snippets, modular CSS3/JS, Metafields, Metaobjects, Judge.me, and JSON-LD SEO schema (as shipped on ellitee.com).",
  },
  {
    q: "How do you use AI tools like Cursor, Antigravity, and Claude in production?",
    a: "I use Cursor & Antigravity for contextual multi-file generation, refactoring, and edge-case resolution, and Claude for complex architectural planning, API design, and root-cause debugging—while reviewing every line for production reliability.",
  },
  {
    q: "What backend and database stack do you work with?",
    a: "I build RESTful APIs and Next.js Route Handlers in Node.js and TypeScript backed by MongoDB Atlas, including Role-Based Access Control (RBAC), validation, and third-party API integrations.",
  },
  {
    q: "Where are you based and can you collaborate remotely?",
    a: "I am based in Surat, Gujarat, India, with 4+ years of hands-on agency and product delivery experience, comfortable working onsite, hybrid, or remotely with global teams.",
  },
  {
    q: "How can I reach you or download your resume?",
    a: "You can download my PDF resume right from the header/about section, email me directly at gawaledipak109@gmail.com, call +91 8160711253, or submit the contact form below.",
  },
];

export const PROJECTS_DATA: PortfolioProject[] = [
  {
    id: "ktc-b-wing",
    slug: "ktc-b-wing",
    title: "KTC B-Wing — Flat Management System",
    subtitle: "Residential Society Operations & Financial Platform",
    role: "Full Stack Developer",
    category: "fullstack",
    liveUrl: "https://ktc-b-wing.vercel.app/",
    image: "/images/projects/ktc-b-wing.png",
    techStack: [
      "Next.js",
      "Next.js Route Handlers / API Routes",
      "MongoDB Atlas",
      "Antigravity AI",
    ],
    summary:
      "Centralized full-stack web application engineered to streamline residential society operations, automated monthly maintenance collections, expense tracking, and event scheduling.",
    highlights: [
      {
        label: "Role-Based Access Control (RBAC)",
        detail:
          "Built robust authentication and authorization for separate Admin and User dashboards with strict permission controls.",
      },
      {
        label: "Financial & Operational Modules",
        detail:
          "Created automated tracking systems for monthly flat maintenance payments and transparent society expense recording.",
      },
      {
        label: "Event & Notice Management",
        detail:
          "Integrated a centralized event module for scheduling and organizing society-wide events and official notices.",
      },
      {
        label: "Backend & AI Productivity",
        detail:
          "Paired Next.js Route Handlers with MongoDB Atlas for high-availability storage, accelerated with Antigravity AI for rapid edge-case resolution.",
      },
    ],
    metrics: [
      { label: "Architecture", value: "App Router + RBAC" },
      { label: "Database", value: "MongoDB Atlas" },
    ],
  },
  {
    id: "ellitee-shopify",
    slug: "ellitee-shopify",
    title: "Ellitee — Beauty & Personal Care E-commerce Store",
    subtitle: "Custom End-to-End Shopify Storefront",
    role: "Shopify Developer",
    category: "shopify",
    liveUrl: "https://www.ellitee.com/",
    image: "/images/projects/ellitee.jpg",
    techStack: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Metafields",
      "Metaobjects",
      "JSON-LD Schema",
      "Judge.me",
    ],
    summary:
      "Designed and custom-coded a complete Shopify storefront from scratch tailored for beauty and personal care retail, featuring structured dynamic blocks and conversion-focused performance.",
    highlights: [
      {
        label: "Custom Theme Architecture",
        detail:
          "Engineered custom theme sections, dynamic templates, and reusable snippets using Liquid, CSS3, and modular JavaScript.",
      },
      {
        label: "Structured Data Management",
        detail:
          "Configured Shopify Metafields and Metaobjects for dynamic product features, rich ingredient blocks, and flexible merchandising.",
      },
      {
        label: "App Integration & SEO",
        detail:
          "Integrated Judge.me for verified customer reviews and injected structured JSON-LD schema to boost search engine visibility.",
      },
      {
        label: "Storefront Optimization",
        detail:
          "Enhanced storefront navigation, mobile layout responsiveness, and checkout flow performance.",
      },
    ],
    metrics: [
      { label: "Platform", value: "Custom Liquid Theme" },
      { label: "SEO & Reviews", value: "JSON-LD + Judge.me" },
    ],
  },
  {
    id: "underpinnings-shopify",
    slug: "underpinnings-shopify",
    title: "Underpinnings Lingerie — End-to-End Shopify Store",
    subtitle: "Scratch-to-End Boutique & Bra-Fitting E-Commerce Build",
    role: "Shopify Developer",
    category: "shopify",
    liveUrl: "https://www.underpinningslingerie.com/",
    image: "/images/projects/underpinnings.jpg",
    techStack: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Metafields",
      "Metaobjects",
      "JSON-LD Schema",
      "Responsive UI",
    ],
    summary:
      "Built a complete Shopify e-commerce storefront from scratch to end for a premier boutique lingerie and bra-fitting brand, supporting multi-brand merchandising and inclusive sizing.",
    highlights: [
      {
        label: "Scratch-to-End Storefront Build",
        detail:
          "Architected and launched the full Shopify store from ground zero with custom Liquid sections, snippets, and responsive templates.",
      },
      {
        label: "Inclusive Catalog & Variant UX",
        detail:
          "Structured collections and variant selectors for an extensive size range (28A–54N & XS–3X) across multiple international brands.",
      },
      {
        label: "Service & Consultation Flows",
        detail:
          "Designed dedicated content sections and booking journeys for personalized bra-fitting consultations alongside retail shopping.",
      },
      {
        label: "Performance & SEO Optimization",
        detail:
          "Optimized mobile navigation, asset loading speed, structured product metadata, and conversion-ready checkout usability.",
      },
    ],
    metrics: [
      { label: "Delivery", value: "Scratch to Launch" },
      { label: "Catalog", value: "Multi-Brand + Sizing" },
    ],
  },
  {
    id: "snowo-distillers-shopify",
    slug: "snowo-distillers-shopify",
    title: "SNOWO Distillers — Premium German Craft Gin Shopify Store",
    subtitle: "Luxury Spirits E-Commerce, Age-Gate & Tasting Booking Experience",
    role: "Shopify Developer",
    category: "shopify",
    liveUrl: "https://snowo-distillers.com/",
    image: "/images/projects/snowo-distillers.png",
    techStack: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Metafields",
      "Multi-Currency (EUR)",
      "Responsive UI",
    ],
    summary:
      "Built and customized a luxury Shopify e-commerce storefront for SNOWO Distillers, a German craft gin distillery, featuring an 18+ age-gate, featured spirits sliders, tasting event bookings, and B2B private label flows.",
    highlights: [
      {
        label: "Luxury Brand & Age-Gate UX",
        detail:
          "Implemented a custom 18+ age-verification modal and a dark forest-green & copper aesthetic tailored to premium small-batch spirits.",
      },
      {
        label: "Spirits Catalog & Tasting Bookings",
        detail:
          "Configured interactive product sliders for signature gins, limited editions, and bookable SNOWO Tasting event tickets with per-liter pricing.",
      },
      {
        label: "Trust Signals & German Compliance",
        detail:
          "Integrated award badges, press logos, Google Reviews carousel, multi-payment badges, and German legal/compliance footer pages.",
      },
      {
        label: "B2B & Multi-Region Storefront",
        detail:
          "Added dedicated Private Label / B2B inquiry journeys, country/currency selector (EUR), and free-shipping threshold announcements.",
      },
    ],
    metrics: [
      { label: "Platform", value: "Shopify Storefront" },
      { label: "Region", value: "Germany & EU (EUR)" },
    ],
  },
  {
    id: "svarna-jewellery",
    slug: "svarna-jewellery",
    title: "Svarna Jewellery — Luxury Diamond E-Commerce Store",
    subtitle: "Next.js App Router Luxury Jewellery & Bridal Storefront",
    role: "Full Stack Next.js Developer",
    category: "fullstack",
    liveUrl: "https://svarna-jewellery-premium.vercel.app/",
    image: "/images/projects/svarna-jewellery.png",
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "App Router",
      "Next/Image",
      "REST API",
      "Responsive UI",
    ],
    summary:
      "Built a luxury e-commerce storefront for Svarna Jewellery using Next.js App Router, featuring curated bridal & festive chapters, interactive metal-finish swatches, live deal countdowns, wishlist, and shopping bag flows.",
    highlights: [
      {
        label: "Next.js App Router & Responsive UI",
        detail:
          "Architected with Next.js App Router, RSC prefetching, optimized next/image assets, and adaptive mobile-to-desktop navigation.",
      },
      {
        label: "Interactive Merchandising & Swatches",
        detail:
          "Implemented category-tabbed product showcases, INR pricing with discount badges, ratings, and live Gold/Rose Gold/Silver finish swatches.",
      },
      {
        label: "Curated Chapters & Deal Countdown",
        detail:
          "Designed editorial Bridal & Festive jewellery chapters, a 24-hour Deal of the Day countdown timer, and Svarna Reels & Lookbook sections.",
      },
      {
        label: "Auth, Wishlist & Shopping Bag",
        detail:
          "Integrated user authentication (/api/auth/me), wishlist management, persistent shopping bag drawer, and concierge support flows.",
      },
    ],
    metrics: [
      { label: "Framework", value: "Next.js App Router" },
      { label: "Hosting", value: "Vercel" },
    ],
  },
];

export const SKILLS_DATA: SkillsApiResponse = {
  radar: [
    {
      axis: "Frontend (React / Next.js)",
      shortLabel: "Frontend",
      score: 95,
      fullMark: 100,
    },
    {
      axis: "Backend & APIs (Node.js / Next.js Routes / MongoDB)",
      shortLabel: "Backend & APIs",
      score: 90,
      fullMark: 100,
    },
    {
      axis: "Shopify & E-Commerce (Liquid / Metafields / SEO)",
      shortLabel: "Shopify & SEO",
      score: 92,
      fullMark: 100,
    },
    {
      axis: "AI & Workflow Automation (Cursor / Antigravity / Claude)",
      shortLabel: "AI & Automation",
      score: 94,
      fullMark: 100,
    },
    {
      axis: "Debugging & Performance Optimization",
      shortLabel: "Perf & Debug",
      score: 90,
      fullMark: 100,
    },
  ],
  stackFocus: [
    {
      name: "React / Next.js",
      proficiency: 95,
      years: "4+ yrs",
      focus: "App Router, SSR/RSC, Responsive UI",
    },
    {
      name: "Shopify Liquid",
      proficiency: 92,
      years: "3+ yrs",
      focus: "Custom Themes, Metafields, Metaobjects",
    },
    {
      name: "Node.js / REST APIs",
      proficiency: 90,
      years: "4+ yrs",
      focus: "Route Handlers, Integrations, Auth",
    },
    {
      name: "MongoDB Atlas",
      proficiency: 88,
      years: "3+ yrs",
      focus: "Schema Design, Aggregation, Indexing",
    },
    {
      name: "AI Dev Tools",
      proficiency: 94,
      years: "Daily",
      focus: "Cursor, Antigravity, Claude Workflows",
    },
  ],
  categories: [
    {
      id: "frontend",
      title: "Frontend",
      accent: "indigo",
      skills: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Responsive Web Design",
      ],
    },
    {
      id: "ecommerce",
      title: "E-Commerce",
      accent: "emerald",
      skills: [
        "Shopify Theme Dev",
        "Liquid",
        "Metafields",
        "Metaobjects",
        "JSON-LD Schema",
      ],
    },
    {
      id: "backend",
      title: "Backend & DB",
      accent: "indigo",
      skills: [
        "Node.js",
        "RESTful APIs",
        "Next.js Route Handlers",
        "MongoDB Atlas",
      ],
    },
    {
      id: "ai",
      title: "AI & Automation",
      accent: "emerald",
      skills: [
        "Cursor",
        "Antigravity",
        "Claude",
        "Task & Workflow Automation",
      ],
    },
    {
      id: "tools",
      title: "Tools & Practices",
      accent: "indigo",
      skills: [
        "Git",
        "App Integrations (Judge.me)",
        "API Integration",
        "Debugging",
        "Troubleshooting",
        "Agile Development",
      ],
    },
  ],
};

export const EXPERIENCE_DATA = [
  {
    id: "trio-spire",
    company: "Trio Spire IT Solutions",
    role: "Full Stack Developer",
    duration: "1 Nov 2023 – Present",
    location: "Surat, India",
    badge: "Current / Latest",
    bullets: [
      "Architected and deployed responsive full-stack web applications using React.js, Node.js, and modern JavaScript.",
      "Engineered custom Shopify storefronts using Liquid, custom sections, snippets, and templates to fulfill complex e-commerce requirements.",
      "Built automated development workflows and leveraged AI tools (Cursor, Antigravity, Claude) to accelerate delivery and debugging.",
      "Optimized web performance, resolved critical production issues, and managed continuous client maintenance.",
    ],
    tags: ["React.js", "Node.js", "Shopify Liquid", "Cursor", "Antigravity", "Claude"],
  },
  {
    id: "vasundhara-infotech",
    company: "Vasundhara Infotech",
    role: "Web Developer",
    duration: "12 Sep 2022 – 11 Oct 2023",
    location: "Surat, India",
    badge: "Foundation",
    bullets: [
      "Developed interactive UI components and client-side features using React.js.",
      "Implemented backend server logic, RESTful endpoints in Node.js, and third-party API integrations.",
      "Systematically debugged and resolved issues to improve application stability and reliability.",
    ],
    tags: ["React.js", "Node.js", "REST APIs", "Debugging", "Testing"],
  },
];

export const AI_WORKFLOW_DATA = {
  tools: [
    {
      name: "Cursor & Antigravity",
      badge: "Execution & Velocity",
      description:
        "Contextual code generation, multi-file refactoring, rapid prototyping, and automated edge-case resolution.",
    },
    {
      name: "Claude",
      badge: "Architecture & Debugging",
      description:
        "Complex architectural planning, clean REST & Route Handler API design, and systematic root-cause debugging.",
    },
  ],
  education: {
    institution: "Industrial Training Institute (ITI)",
    trade: "Trade: Mechanic",
    detail:
      "Practical engineering discipline rooted in systematic troubleshooting, mechanical precision, and structured problem-solving.",
  },
  competencies: [
    "Full-Stack Development",
    "E-commerce Optimization",
    "REST API Integration",
    "AI-Driven Productivity",
    "Agile Execution",
  ],
};
