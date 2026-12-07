import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import './index.css';
import {
  certifications,
  education,
  experience,
  featuredProject,
  impactMetrics,
  marqueeItems,
  profile,
  projects,
  technicalSkills,
} from './data/portfolioData';
import {
  AnimatedMetric,
  AnvayaArchVisualizer,
  LiveTopologyGraphic,
  RoleFlipper,
} from './components/MotionGraphics';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const SPRING_CRISP = { type: 'spring', stiffness: 320, damping: 24 };

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function SectionHeader({ tag, title, tagColor }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
    >
      <span className="section-tag" style={{ background: tagColor }}>
        {tag}
      </span>
      <h2 className="section-title">{title}</h2>
    </motion.div>
  );
}

function Navbar({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-bar">
        <a href="#overview" className="nav-logo">
          <span className="nav-logo-badge">{profile.shortName}</span>
          <span>K T GOWTHAM</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link-pill ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={profile.links.anvaya}
            target="_blank"
            rel="noreferrer"
            className="nb-btn nb-btn-sm"
            style={{ background: 'var(--c-cobalt)' }}
          >
            Anvaya ↗
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="nb-btn nb-btn-sm"
            style={{ background: '#ffffff' }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="nb-btn nb-btn-sm mobile-menu-btn"
            style={{ background: 'var(--c-amber)' }}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
              >
                → {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="overview" className="hero">
      <div className="hero-grid">
        {/* Left Main Editorial Card */}
        <motion.div
          className="hero-main-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_CRISP}
        >
          <div className="hero-sticker-row">
            <span className="sticker" style={{ background: 'var(--c-mint)' }}>
              <span className="live-dot" aria-hidden="true" />
              OPEN TO FULL-STACK ROLES
            </span>
            <span className="sticker" style={{ background: 'var(--c-amber)' }}>
              {profile.location}
            </span>
          </div>

          <h1 className="hero-name">{profile.name}</h1>

          <RoleFlipper />

          <div className="hero-roles-line">{profile.roles.join('  ·  ')}</div>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta-row">
            <a
              href="#projects"
              className="nb-btn"
              style={{ background: 'var(--c-coral)' }}
            >
              Explore Projects ↓
            </a>
            <a
              href="#contact"
              className="nb-btn"
              style={{ background: 'var(--c-cobalt)' }}
            >
              Get in Touch
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="nb-btn"
              style={{ background: '#ffffff' }}
            >
              GitHub ↗
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="nb-btn"
              style={{ background: '#ffffff' }}
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Right Engineering Spec & Live Topology Card */}
        <motion.aside
          className="spec-window"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, ...SPRING_CRISP }}
          aria-label="Developer profile specification"
        >
          <div className="window-chrome">
            <div className="chrome-dots" aria-hidden="true">
              <span className="chrome-dot" style={{ background: 'var(--c-coral)' }} />
              <span className="chrome-dot" style={{ background: 'var(--c-amber)' }} />
              <span className="chrome-dot" style={{ background: 'var(--c-mint)' }} />
            </div>
            <span>engineer_profile.sys</span>
          </div>

          <div className="spec-body">
            <LiveTopologyGraphic />

            <div className="spec-info-list">
              <div className="spec-row">
                <div className="spec-label">Current Role</div>
                <div className="spec-val">Web Developer · RDS Digital, Bengaluru</div>
              </div>

              <div className="spec-row">
                <div className="spec-label">Flagship Solo SaaS</div>
                <div className="spec-val">Anvaya — Multi-Tenant WhatsApp CRM</div>
              </div>

              <div className="spec-row">
                <div className="spec-label">Direct Contact</div>
                <div className="spec-val">
                  {profile.email} · {profile.phone}
                </div>
              </div>
            </div>

            <div className="spec-links-grid">
              <a
                href={profile.links.anvaya}
                target="_blank"
                rel="noreferrer"
                className="nb-btn nb-btn-sm"
                style={{ background: 'var(--c-amber)' }}
              >
                Anvaya Live ↗
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="nb-btn nb-btn-sm"
                style={{ background: 'var(--c-cobalt)' }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Multi-color Animated Metrics Strip */}
      <div className="metrics-grid">
        {impactMetrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            className="metric-card"
            style={{ background: metric.color }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 + idx * 0.05, ...SPRING_CRISP }}
          >
            <div className="metric-value">
              <AnimatedMetric
                numValue={metric.numValue}
                suffix={metric.suffix}
                textValue={metric.textValue}
              />
            </div>
            <div className="metric-label">{metric.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TechMarqueeBanner() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-sep">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [activeModuleId, setActiveModuleId] = useState(featuredProject.modules[0].id);
  const activeModule =
    featuredProject.modules.find((mod) => mod.id === activeModuleId) ??
    featuredProject.modules[0];

  return (
    <section id="projects" className="section">
      <SectionHeader
        tag="01 / Selected Builds"
        title="Projects & Architecture"
        tagColor="var(--c-coral)"
      />

      {/* Interactive 2-Column Flagship Anvaya Workbench */}
      <motion.article
        className="anvaya-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={SPRING_CRISP}
      >
        <div className="anvaya-banner" style={{ background: activeModule.color }}>
          <div>
            <span
              className="sticker"
              style={{ background: '#ffffff', marginBottom: '0.65rem' }}
            >
              {featuredProject.badge}
            </span>
            <h3 className="anvaya-title">{featuredProject.title}</h3>
            <p className="anvaya-subtitle">{featuredProject.subtitle}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <span className="sticker" style={{ background: '#ffffff' }}>
              {featuredProject.statusNote}
            </span>
            <a
              href={featuredProject.url}
              target="_blank"
              rel="noreferrer"
              className="nb-btn"
              style={{ background: '#141414', color: '#ffffff' }}
            >
              {featuredProject.urlLabel} ↗
            </a>
          </div>
        </div>

        <div className="anvaya-body">
          <div className="tag-row">
            {featuredProject.stack.map((tech) => (
              <span key={tech} className="nb-tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="anvaya-split">
            {/* Left Architecture Layer Selector */}
            <div className="arch-sidebar" role="tablist" aria-label="Anvaya architecture modules">
              {featuredProject.modules.map((mod) => {
                const isSelected = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`arch-step-btn ${isSelected ? 'active' : ''}`}
                    style={{
                      background: isSelected ? mod.color : undefined,
                    }}
                  >
                    <span className="arch-step-num">{mod.step}</span>
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Animated SVG Flow + Module Detail */}
            <div className="arch-detail-col">
              <AnvayaArchVisualizer
                modules={featuredProject.modules}
                activeModuleId={activeModuleId}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  className="arch-panel"
                  role="tabpanel"
                  style={{ background: activeModule.color }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div>
                    <h4>{activeModule.heading}</h4>
                    <p>{activeModule.description}</p>
                  </div>
                  <div className="tag-row">
                    {activeModule.tags.map((tag) => (
                      <span key={tag} className="nb-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Equalized 3-Column Project Cards */}
      <div className="projects-grid">
        {projects.map((project, idx) => (
          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.06, ...SPRING_CRISP }}
          >
            <div className="project-card-top" style={{ background: project.color }}>
              <span className="sticker" style={{ background: '#ffffff' }}>
                {project.context} · {project.category}
              </span>
              <h3 className="project-title">{project.title}</h3>
            </div>

            <div className="project-card-body">
              <div>
                <p className="project-summary">{project.summary}</p>
                <ul className="nb-bullets" style={{ marginTop: '0.85rem' }}>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="tag-row">
                {project.stack.map((tech) => (
                  <span key={tech} className="nb-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <SectionHeader
        tag="02 / Work History"
        title="Professional Experience"
        tagColor="var(--c-amber)"
      />

      <div className="exp-stack">
        {experience.map((exp, idx) => (
          <motion.article
            key={`${exp.role}-${exp.company}`}
            className="exp-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.06, ...SPRING_CRISP }}
          >
            <div className="exp-card-header" style={{ background: exp.color }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                <span className="exp-num-badge">{exp.num}</span>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{exp.role}</h3>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    {exp.company} · {exp.location}
                  </div>
                </div>
              </div>

              <span className="sticker" style={{ background: '#ffffff' }}>
                {exp.current && <span className="live-dot" aria-hidden="true" />}
                {exp.period}
              </span>
            </div>

            <div className="exp-card-body">
              <div className="tag-row" style={{ alignContent: 'flex-start' }}>
                {exp.stack.map((tech) => (
                  <span key={tech} className="nb-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="nb-bullets">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        tag="03 / Technical Stack"
        title="Skills & Tooling"
        tagColor="var(--c-cobalt)"
      />

      <div className="skills-bento">
        {technicalSkills.map((group, idx) => (
          <motion.div
            key={group.category}
            className="skill-card"
            style={{ background: group.color }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.05, ...SPRING_CRISP }}
          >
            <div className="skill-card-head">
              <h3 className="skill-card-title">{group.category}</h3>
              <span className="sticker" style={{ background: '#ffffff' }}>
                {group.tag}
              </span>
            </div>
            <div className="skill-pills">
              {group.items.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="education" className="section">
      <SectionHeader
        tag="04 / Credentials"
        title="Education & Certifications"
        tagColor="var(--c-mint)"
      />

      <div className="edu-grid">
        <motion.div
          className="edu-card"
          style={{ background: 'var(--c-mint)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={SPRING_CRISP}
        >
          <span className="sticker" style={{ background: '#ffffff' }}>
            EDUCATION
          </span>
          {education.map((edu) => (
            <div key={edu.degree} className="edu-item">
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-school">{edu.institution}</div>
              <div className="edu-meta">
                {edu.period} · {edu.score}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="edu-card"
          style={{ background: 'var(--c-lilac)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.06, ...SPRING_CRISP }}
        >
          <span className="sticker" style={{ background: '#ffffff' }}>
            CERTIFICATIONS
          </span>
          {certifications.map((cert) => (
            <div key={cert.title} className="edu-item">
              <div className="edu-degree">{cert.title}</div>
              <div className="edu-meta">Issued by {cert.issuer}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section" style={{ paddingBottom: '4.5rem' }}>
      <motion.div
        className="contact-box"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={SPRING_CRISP}
      >
        <span className="sticker" style={{ background: 'var(--accent-primary)' }}>
          05 / LET&apos;S COLLABORATE
        </span>
        <h2 className="contact-headline">LET&apos;S BUILD TOGETHER.</h2>
        <p className="contact-sub">
          Full-Stack engineering, multi-tenant SaaS architecture, or end-to-end client web delivery —
          based in {profile.location} and ready to contribute.
        </p>

        <div className="contact-actions">
          <a
            href={`mailto:${profile.email}`}
            className="nb-btn"
            style={{ background: 'var(--accent-primary)' }}
          >
            {profile.email} ↗
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="nb-btn"
            style={{ background: 'var(--accent-secondary)' }}
          >
            +91 {profile.phone}
          </a>
        </div>

        <div className="footer-links">
          <a
            href={profile.links.anvaya}
            target="_blank"
            rel="noreferrer"
            className="nb-btn nb-btn-sm"
            style={{ background: '#ffffff' }}
          >
            anvayaengine.com ↗
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="nb-btn nb-btn-sm"
            style={{ background: '#ffffff' }}
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="nb-btn nb-btn-sm"
            style={{ background: '#ffffff' }}
          >
            GitHub ↗
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('ktg-nb-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('ktg-nb-theme', theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <>
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main className="page-shell">
        <HeroSection />
      </main>

      <TechMarqueeBanner />

      <div className="page-shell">
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </div>
    </>
  );
}

export default App;
