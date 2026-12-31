/**
 * Updated resume content for K T Gowtham structured as engineering case studies.
 */

export const profile = {
  name: "K T GOWTHAM",
  shortName: "KTG",
  roles: ["Full-Stack Developer", "React.js", "Node.js", "TypeScript"],
  location: "Bengaluru, India",
  phone: "+91-9535305049",
  phoneHref: "+919535305049",
  email: "ktgowtham89@gmail.com",
  summary:
    "Full-Stack Developer with 1+ year of experience shipping production web applications end to end. Delivered a 100+ endpoint agency operations platform at RDS Digital and independently architected, built and deployed Anvaya, a multi-tenant B2B CRM SaaS with WhatsApp automation, AI email workflows and enterprise-grade security. Owns features from requirements to deployment.",
  links: {
    linkedin: "https://www.linkedin.com/in/k-t-gowtham-4040a3281",
    github: "https://github.com/ktgowtham7",
    anvaya: "https://anvayaengine.com",
    fabicon: "https://fabiconfacade.com",
  },
};

export const heroStats = [
  { value: "1+ yr", label: "Production Experience" },
  { value: "100+", label: "REST API Endpoints" },
  { value: "38", label: "Relational Models" },
  { value: "2", label: "Production CRMs" },
];

export const caseStudies = [
  {
    id: "anvaya",
    index: "01",
    tag: "MULTI-TENANT SAAS · SOLO ARCHITECT & DEVELOPER",
    title: "Anvaya",
    subtitle: "Multi-Tenant B2B Lead CRM and WhatsApp Automation SaaS",
    url: "https://anvayaengine.com",
    urlLabel: "anvayaengine.com",
    visualType: "anvaya",
    accent: "#111111",
    tint: "#F4F4F4",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "WhatsApp Cloud API",
      "Meta Graph API",
      "Google Search Console & Analytics APIs",
      "Groq LLM",
    ],
    highlights: [
      "Architected and single-handedly built a multi-tenant SaaS from scratch, with tenant_id data isolation, a Super Admin feature-flag switchboard and per-tenant seat and quota controls.",
      "Integrated the Meta Graph API to pull leads from Meta Lead Ads, and built lead ingestion REST APIs and webhooks (WordPress, Elementor, Pabbly, embeddable JS widget) with phone normalization and duplicate merging.",
      "Connected the Google Search Console and Google Analytics APIs to pull website performance data into the CRM.",
      "Integrated the WhatsApp Cloud API for a stateless bot (menus, FAQ matching, slot booking, human handover) and a multi-agent inbox with round-robin assignment, opt-out compliance and bulk broadcasts.",
      "Added an AI-powered email drip engine (Groq LLM) with HMAC-signed open and click tracking, plus GST-compliant invoicing with payment links.",
      "Hardened security with bcrypt, email 2FA, AES-256-GCM encryption of tenant credentials, HMAC-SHA256 webhook verification, Zod validation and rate limiting.",
    ],
  },
  {
    id: "hiring-crm",
    index: "02",
    tag: "PRODUCTION ATS · RDS DIGITAL",
    title: "10X Hiring CRM",
    subtitle: "Recruitment CRM and Applicant Tracking System",
    visualType: "crm",
    accent: "#111111",
    tint: "#F4F4F4",
    stack: [
      "React",
      "PHP REST API",
      "MySQL (PDO)",
      "Zoho WorkDrive API",
      "RBAC",
      "GitHub Actions CI/CD",
    ],
    highlights: [
      "Built a responsive React single-page application connected to a PHP REST API and MySQL (PDO) to manage the end-to-end recruitment lifecycle.",
      "Implemented role-based access control (Super Admin, Member, User) with dynamic React UI rendering and server-side route validation.",
      "Engineered an offline-first sync engine using local storage and dirty-flag tracking, so changes made offline are pushed to the API on re-login with no data loss.",
      "Integrated the Zoho WorkDrive API to upload candidate resumes to categorized cloud folders and link them to candidates.",
      "Designed a drag-and-drop Kanban hiring pipeline with requirement aging alerts (14/28/45+ days) and a daily action centre.",
      "Built invoicing, KPI metrics and funnel charts; set up GitHub Actions CI/CD for automatic deployment on every push.",
    ],
  },
  {
    id: "agency-ops",
    index: "03",
    tag: "INTERNAL PLATFORM · RDS DIGITAL",
    title: "Agency Operations Platform",
    subtitle: "Centralized Client, SOW, Task & Client Health Architecture",
    visualType: "agency",
    accent: "#111111",
    tint: "#F4F4F4",
    stack: [
      "React.js",
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "RBAC (4 Roles)",
    ],
    highlights: [
      "Engineered an agency operations platform centralizing clients, SOWs, tasks and client health, backed by 38 relational models, 22 route modules and 100+ REST API endpoints.",
      "Implemented role-based access control (RBAC) for 4 user types, securing internal business workflows.",
    ],
  },
  {
    id: "freelance-web",
    index: "04",
    tag: "CLIENT DELIVERY · FREELANCE",
    title: "Fabicon Facade & SIAM Thai Visa",
    subtitle: "Responsive Client Websites Owned from Requirements to Launch",
    url: "https://fabiconfacade.com",
    urlLabel: "fabiconfacade.com",
    visualType: "clients",
    accent: "#111111",
    tint: "#F4F4F4",
    stack: ["Frontend Engineering", "Responsive Design", "Scoping & Delivery"],
    highlights: [
      "Design, build and deploy responsive websites and web solutions for clients, owning requirements, frontend, communication and delivery.",
      "Redesigned the Fabicon Facade website (services, projects, careers, contact and legal pages); previously built the SIAM Thai Visa website.",
    ],
  },
];

export const experience = [
  {
    num: "01",
    role: "Web Developer",
    company: "RDS Digital",
    period: "Nov 2025 – Present",
    current: true,
    bullets: [
      "Engineered an agency operations platform centralizing clients, SOWs, tasks and client health, backed by 38 relational models, 22 route modules and 100+ REST API endpoints.",
      "Implemented role-based access control (RBAC) for 4 user types, securing internal business workflows.",
      "Built the 10X Hiring CRM, a recruitment CRM and applicant tracking system.",
    ],
  },
  {
    num: "02",
    role: "Freelance Web Developer",
    company: "Self-Employed (part-time)",
    period: "Late 2025 – Present",
    current: true,
    bullets: [
      "Design, build and deploy responsive websites and web solutions for clients, owning requirements, frontend, communication and delivery.",
      "Redesigned the Fabicon Facade website (services, projects, careers, contact and legal pages); previously built the SIAM Thai Visa website.",
    ],
  },
  {
    num: "03",
    role: "WordPress Developer Intern",
    company: "Amika Softwares",
    period: "May 2025 – Jul 2025",
    current: false,
    bullets: ["Built and customized client websites using WordPress."],
  },
];

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    code: "01",
    accent: "#111111",
    tint: "#F4F4F4",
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
    id: "backend",
    title: "Backend & APIs",
    code: "02",
    accent: "#111111",
    tint: "#F4F4F4",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "REST API Design",
      "JWT Authentication",
      "RBAC",
      "Webhooks",
      "Prisma ORM",
      "Zod",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    code: "03",
    accent: "#111111",
    tint: "#F4F4F4",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
  },
  {
    id: "tools",
    title: "Tools & Integrations",
    code: "04",
    accent: "#111111",
    tint: "#F4F4F4",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "Render",
      "Postman",
      "Chrome Extensions (MV3)",
      "WhatsApp Cloud API",
      "Meta Graph API",
      "Google Search Console & Analytics APIs",
    ],
  },
];

export const education = [
  {
    degree: "B.E. in Computer Science",
    institution: "Atria Institute of Technology",
    meta: "2021 – 2025  |  CGPA: 7.4/10",
  },
  {
    degree: "Pre-University Course",
    institution: "BGS PU College",
    meta: "Percentage: 86%",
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
