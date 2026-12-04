import type {
  PortfolioProject,
  SkillsApiResponse,
} from "@/types/portfolio";

export const PROFILE_DATA = {
  name: "Dipak B. Gawale",
  brand: "DIPAK.DEV",
  role: "Full Stack Developer | React.js • Node.js • Next.js • Shopify",
  location: "Surat, Gujarat, India",
  statusBadge: "Available for Full Stack & Shopify Roles • Surat, India",
  email: "gawaledipak109@gmail.com",
  phone: "+91 8160711253",
  phoneRaw: "8160711253",
  bio: "Results-driven Full Stack Developer with 4+ years of experience building scalable web applications, custom Shopify storefronts from scratch, and AI-accelerated automation workflows.",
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

export const PROJECTS_DATA: PortfolioProject[] = [
  {
    id: "ktc-b-wing",
    slug: "ktc-b-wing",
    title: "KTC B-Wing — Flat Management System",
    subtitle: "Residential Society Operations & Financial Platform",
    role: "Full Stack Developer",
    category: "fullstack",
    liveUrl: "https://ktc-b-wing.vercel.app/",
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
    duration: "3 Years (2 Yrs 11 Mos)",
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
    duration: "1 Year 2 Months",
    location: "Surat, India",
    badge: "Foundation",
    bullets: [
      "Developed interactive UI components and client-side features using React.js.",
      "Implemented backend server logic, RESTful APIs in Node.js, and third-party API integrations.",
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
