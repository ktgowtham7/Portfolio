/**
 * Portfolio data sourced from K T Gowtham's updated resume,
 * paired with a curated, recruiter-ready Neo-Brutalist color system.
 */

export const profile = {
  name: "K T GOWTHAM",
  shortName: "KTG",
  roles: ["Full-Stack Developer", "React.js Developer", "Node.js Developer"],
  location: "Bengaluru, Karnataka",
  phone: "9535305049",
  email: "ktgowtham89@gmail.com",
  links: {
    portfolio: "https://gowtham-kt.vercel.app",
    linkedin: "https://www.linkedin.com/in/k-t-gowtham-4040a3281",
    github: "https://github.com/ktgowtham7",
    anvaya: "https://anvayaengine.com",
  },
  summary:
    "Full-Stack Developer with 1+ year of professional experience building React, Node.js and PHP applications: a 100+ endpoint agency dashboard and a recruitment CRM. Also built Anvaya, a multi-tenant WhatsApp CRM SaaS, solo from architecture to deployment, and freelance on client websites.",
};

export const marqueeItems = [
  "REACT.JS & NEXT.JS",
  "TYPESCRIPT",
  "NODE.JS & EXPRESS",
  "PHP & MYSQL",
  "POSTGRESQL & PRISMA ORM",
  "MULTI-TENANT SAAS",
  "WHATSAPP CLOUD API",
  "GITHUB ACTIONS CI/CD",
  "CHROME EXTENSIONS (MV3)",
];

export const impactMetrics = [
  { numValue: 1, suffix: "+ YR", label: "Production Experience", color: "var(--c-amber)" },
  { numValue: 100, suffix: "+", label: "REST Endpoints Built", color: "var(--c-cobalt)" },
  { numValue: 38, suffix: "", label: "Relational Data Models", color: "var(--c-mint)" },
  { textValue: "SOLO", label: "Multi-Tenant SaaS Build", color: "var(--c-lilac)" },
];

export const technicalSkills = [
  {
    category: "Frontend",
    color: "var(--c-cobalt)",
    tag: "UI & Client",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend",
    color: "var(--c-amber)",
    tag: "APIs & Auth",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "REST APIs",
      "JWT Authentication",
      "Prisma ORM",
      "Webhooks",
    ],
  },
  {
    category: "Databases",
    color: "var(--c-mint)",
    tag: "Persistence",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Tools & APIs",
    color: "var(--c-lilac)",
    tag: "DevOps & Platform",
    items: [
      "Git",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "Render",
      "Postman",
      "Chrome Extensions (MV3)",
      "WhatsApp Cloud API",
    ],
  },
];

export const experience = [
  {
    num: "01",
    role: "Web Developer",
    company: "RDS Digital",
    location: "Bengaluru",
    period: "Nov 2025 – Present",
    current: true,
    color: "var(--c-amber)",
    stack: ["React", "Node.js", "PHP", "MySQL", "PostgreSQL", "Zoho WorkDrive"],
    bullets: [
      "Built an agency operations dashboard with 38 relational models, 22 route modules and 100+ REST endpoints, with role-based access for 4 user types.",
      "Developed a recruitment CRM and applicant tracking system in React, PHP and MySQL with offline-first sync and Zoho WorkDrive document integration.",
      "Delivered SOW, task and client health modules, owning work from requirements through deployment.",
    ],
  },
  {
    num: "02",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    location: "Part-time",
    period: "Late 2025 – Present",
    current: true,
    color: "var(--c-lilac)",
    stack: ["Frontend Engineering", "Client Scoping", "Hosting & Delivery"],
    bullets: [
      "Build frontend websites and website-style software solutions for small business clients, handling scoping, client communication, hosting and delivery.",
      "Recent work: Fabicon Facade website redesign (services, projects, careers, contact and legal pages); earlier, the SIAM Thai Visa website.",
    ],
  },
  {
    num: "03",
    role: "WordPress Developer Intern",
    company: "Amika Softwares",
    location: "Internship",
    period: "May 2025 – Jul 2025",
    current: false,
    color: "var(--c-mint)",
    stack: ["WordPress", "Client Customization"],
    bullets: ["Built and customized client websites using WordPress."],
  },
];

export const featuredProject = {
  badge: "FLAGSHIP SAAS · SOLE ARCHITECT & DEVELOPER",
  title: "Anvaya",
  subtitle: "Multi-Tenant B2B Lead CRM and WhatsApp Automation SaaS",
  url: "https://anvayaengine.com",
  urlLabel: "anvayaengine.com",
  statusNote: "CRM app is in Meta review",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind",
    "PostgreSQL",
    "WhatsApp Cloud API",
    "Meta Graph API",
    "Groq LLM",
  ],
  modules: [
    {
      id: "tenancy",
      step: "01",
      label: "Multi-Tenancy",
      shortNode: "TENANT ISOLATION",
      color: "var(--c-amber)",
      heading: "Strict tenant_id Isolation & Admin Controls",
      description:
        "Designed strict tenant_id isolation, a Super Admin feature-flag switchboard and per-tenant seat and quota controls to run many businesses on one platform.",
      tags: ["tenant_id Isolation", "Super Admin Switchboard", "Seat & Quota Controls"],
    },
    {
      id: "ingestion",
      step: "02",
      label: "Lead Ingestion",
      shortNode: "WEBHOOK INGESTION",
      color: "var(--c-cobalt)",
      heading: "Omnichannel Lead APIs & Deduplication",
      description:
        "Built lead ingestion APIs and webhooks (Meta Lead Ads, WordPress, Elementor, Pabbly, embeddable JS widget) with phone normalization and duplicate merging.",
      tags: ["Meta Lead Ads", "WordPress / Elementor", "Pabbly", "Embeddable JS Widget"],
    },
    {
      id: "whatsapp",
      step: "03",
      label: "WhatsApp Engine",
      shortNode: "BOT & INBOX",
      color: "var(--c-mint)",
      heading: "Stateless WhatsApp Bot & Multi-Agent Inbox",
      description:
        "Built a stateless WhatsApp bot (menus, FAQ matching, slot booking, human handover) and a multi-agent inbox with round-robin assignment, opt-out compliance and bulk template broadcasts.",
      tags: ["Stateless Bot", "Round-Robin Inbox", "Opt-Out Compliance", "Bulk Broadcasts"],
    },
    {
      id: "ai-billing",
      step: "04",
      label: "AI Drip & GST",
      shortNode: "GROQ LLM + GST",
      color: "var(--c-lilac)",
      heading: "Groq LLM Email Drips & GST Invoicing",
      description:
        "Added an AI email drip engine (Groq LLM) with HMAC-signed open and click tracking, plus GST-compliant invoicing with payment links.",
      tags: ["Groq LLM", "HMAC Tracking", "GST Invoicing", "Payment Links"],
    },
    {
      id: "security",
      step: "05",
      label: "Security Stack",
      shortNode: "ZERO-TRUST AUTH",
      color: "var(--c-coral)",
      heading: "Encryption, 2FA & Webhook Verification",
      description:
        "Secured with bcrypt, email 2FA, single-device session lock, AES-256-GCM encryption of tenant credentials, HMAC-SHA256 webhook verification, Zod validation and IP rate limiting.",
      tags: ["AES-256-GCM", "Email 2FA", "HMAC-SHA256", "Zod + Rate Limiting"],
    },
  ],
};

export const projects = [
  {
    title: "10X Hiring CRM",
    context: "RDS Digital",
    category: "Recruitment Platform",
    color: "var(--c-cobalt)",
    stack: ["React", "PHP REST API", "MySQL", "GitHub Actions"],
    summary:
      "Kanban-based recruitment pipeline with 3-level role-based access and automated CI/CD through GitHub Actions.",
    highlights: [
      "Offline-first sync & Zoho WorkDrive document integration",
      "3-level role-based access across Kanban hiring stages",
      "Automated CI/CD deployment pipeline via GitHub Actions",
    ],
  },
  {
    title: "Flipkart Seller Product Optimization Dashboard",
    context: "Chrome Extension",
    category: "Manifest V3",
    color: "var(--c-mint)",
    stack: ["MV3", "JavaScript", "Chrome APIs"],
    summary:
      "SKU-level critical crossover analysis and dead-stock detection to help sellers decide pricing and inventory actions.",
    highlights: [
      "SKU-level critical crossover & pricing analytics",
      "Dead-stock detection for actionable inventory moves",
      "Built on Chrome Extension Manifest V3 architecture",
    ],
  },
  {
    title: "Fabicon Facade & SIAM Thai Visa",
    context: "Freelance Delivery",
    category: "Client Production Sites",
    color: "var(--c-amber)",
    stack: ["Frontend", "Scoping", "Hosting & Delivery"],
    summary:
      "End-to-end scoping, design implementation, and production hosting for small business web platforms.",
    highlights: [
      "Fabicon Facade website redesign (services, projects, careers, contact & legal pages)",
      "SIAM Thai Visa client website delivered end-to-end",
    ],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science",
    institution: "Atria Institute of Technology",
    period: "2021 – 2025",
    score: "CGPA 7.4/10",
  },
  {
    degree: "Pre-University (PU)",
    institution: "BGS PU College",
    period: "Completed 2021",
    score: "86%",
  },
];

export const certifications = [
  {
    title: "Java Foundation",
    issuer: "Infosys Springboard",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM",
  },
];
