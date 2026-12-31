import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import './index.css';
import {
  caseStudies,
  certifications,
  education,
  experience,
  heroStats,
  profile,
  skillGroups,
} from './data/portfolioData';
import { ArrowPillButton, CaseStudyVisual } from './components/PortfolioVisuals';

const NAV_ITEMS = [
  { id: 'work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

const EASE = [0.16, 1, 0.3, 1];

function ScrollLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-line" style={{ scaleX }} />;
}

function SectionHeader({ kicker, title, description }) {
  return (
    <motion.div
      className="sec-head"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div>
        <div className="kicker">{kicker}</div>
        <h2 className="sec-title">{title}</h2>
      </div>
      {description && <p className="sec-desc">{description}</p>}
    </motion.div>
  );
}

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <div className="nav">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>K T Gowtham</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navPillActive"
                    className="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="nav-cta">
            Get in Touch
          </a>
          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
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
            transition={{ duration: 0.18 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection({ onSelectCaseStudy }) {
  const handleJump = (id) => {
    onSelectCaseStudy(id);
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="hero">
      <div className="hero-top-meta">
        <span className="avail-pill">
          <span className="avail-dot" aria-hidden="true" />
          OPEN TO FULL-STACK ENGINEERING ROLES
        </span>
        <span>
          {profile.location} · {profile.phone} · {profile.email}
        </span>
      </div>

      <div className="hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <h1 className="hero-title">
            {profile.name}
            <br />
            <span className="orange-accent">Full-Stack</span> Developer.
          </h1>

          <div className="hero-subtitle-bar">
            {profile.roles.map((role, idx) => (
              <span key={role} className={`role-chip ${idx === 0 ? 'hot' : ''}`}>
                {role}
              </span>
            ))}
          </div>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta-row">
            <ArrowPillButton href="#work">Explore Selected Work</ArrowPillButton>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              GitHub ↗
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.links.anvaya}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              anvayaengine.com ↗
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero-index-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          aria-label="Engineering highlights"
        >
          <div className="index-card-top">
            <span>ENGINEERING INDEX</span>
            <span style={{ color: 'var(--orange)' }}>● PRODUCTION</span>
          </div>

          <div className="index-stats-grid">
            {heroStats.map((stat) => (
              <div key={stat.label} className="index-stat">
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="index-jump-list">
            {caseStudies.map((cs) => (
              <button
                key={cs.id}
                type="button"
                className="index-jump-btn"
                onClick={() => handleJump(cs.id)}
              >
                <span>
                  <span className="index-jump-code">
                    <span className="index-jump-dot" aria-hidden="true" />
                    {cs.index}
                  </span>
                  {cs.title}
                </span>
                <span>→</span>
              </button>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

function WorkSection({ activeStudyId, onSelectStudy }) {
  const activeStudy =
    caseStudies.find((cs) => cs.id === activeStudyId) ?? caseStudies[0];

  return (
    <section id="work" className="section">
      <SectionHeader
        kicker="01 / Selected Work"
        title="Projects & Case Studies"
        description="Production SaaS platforms, recruitment systems, agency infrastructure, and live client builds owned end to end."
      />

      <div className="work-layout">
        <div className="work-selector-list" role="tablist" aria-label="Project case studies">
          {caseStudies.map((study) => {
            const isSelected = study.id === activeStudyId;
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectStudy(study.id)}
                className={`work-tab-btn ${isSelected ? 'active' : ''}`}
              >
                <span className="work-tab-num">
                  <span className="index-jump-dot" aria-hidden="true" />
                  {study.index}
                </span>
                <span className="work-tab-title">{study.title}</span>
                <span className="work-tab-sub">{study.subtitle}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeStudy.id}
            className="case-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            <div className="case-header">
              <div>
                <div className="case-kicker">
                  {activeStudy.index} / {activeStudy.tag}
                </div>
                <h3 className="case-title">{activeStudy.title}</h3>
                <p className="case-subtitle">{activeStudy.subtitle}</p>
              </div>

              {activeStudy.url && (
                <ArrowPillButton
                  href={activeStudy.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activeStudy.urlLabel}
                </ArrowPillButton>
              )}
            </div>

            <CaseStudyVisual study={activeStudy} />

            <div className="case-stack">
              {activeStudy.stack.map((tech) => (
                <span key={tech} className="stack-pill">
                  {tech}
                </span>
              ))}
            </div>

            <ul
              className={`case-bullets ${
                activeStudy.highlights.length >= 4 ? 'two-col' : ''
              }`}
            >
              {activeStudy.highlights.map((bullet) => (
                <li key={bullet} className="case-bullet">
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <SectionHeader
        kicker="02 / Career"
        title="Work Experience"
        description="1+ year of full-stack software delivery across agency platforms, recruitment CRMs, and freelance client builds."
      />

      <div className="exp-table">
        {experience.map((exp) => (
          <motion.article
            key={`${exp.role}-${exp.company}`}
            className="exp-row"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="exp-period">
              {exp.current && <span className="avail-dot" aria-hidden="true" />}
              <span>{exp.period}</span>
            </div>

            <div>
              <h3 className="exp-role">{exp.role}</h3>
              <div className="exp-company">{exp.company}</div>
            </div>

            <ul className="case-bullets">
              {exp.bullets.map((bullet) => (
                <li key={bullet} className="case-bullet">
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  const [filter, setFilter] = useState('all');

  const visibleGroups =
    filter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === filter);

  return (
    <section id="skills" className="section">
      <SectionHeader
        kicker="03 / Capabilities"
        title="Technical Skills"
        description="Core frontend, backend, relational database, and third-party API stack used in production."
      />

      <div className="filter-bar" role="tablist" aria-label="Filter technical skills">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
        >
          All Stack
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setFilter(group.id)}
            className={`filter-pill ${filter === group.id ? 'active' : ''}`}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="skills-matrix">
        {visibleGroups.map((group) => (
          <motion.div
            key={group.id}
            layout
            className="skill-box"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="skill-box-head">
              <h3 className="skill-box-title">{group.title}</h3>
              <span className="skill-box-code">{group.code}</span>
            </div>
            <div className="skill-tags">
              {group.items.map((item) => (
                <span key={item} className="skill-tag">
                  {item}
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
        kicker="04 / Background"
        title="Education & Certifications"
      />

      <div className="edu-bento">
        <div className="edu-card">
          <div className="edu-badge">Education</div>
          {education.map((edu) => (
            <div key={edu.degree} className="edu-item">
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-meta">
                {edu.institution} · {edu.meta}
              </div>
            </div>
          ))}
        </div>

        <div className="edu-card">
          <div className="edu-badge">Certifications</div>
          {certifications.map((cert) => (
            <div key={cert.title} className="edu-item">
              <div className="edu-degree">{cert.title}</div>
              <div className="edu-meta">{cert.issuer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer id="contact" className="footer-wrap">
      <div className="footer-card">
        <div className="kicker" style={{ color: 'var(--orange)' }}>
          05 / Get In Touch
        </div>
        <h2 className="footer-headline">
          Let&apos;s build
          <br />
          something <span className="orange-accent">production-ready.</span>
        </h2>

        <div className="footer-actions">
          <ArrowPillButton href={`mailto:${profile.email}`} variant="light">
            {profile.email}
          </ArrowPillButton>
          <a href={`tel:${profile.phoneHref}`} className="link-underline">
            {profile.phone}
          </a>
        </div>

        <div className="footer-bar">
          <span>
            {profile.name} · {profile.location}
          </span>
          <div className="footer-links">
            <a href={profile.links.anvaya} target="_blank" rel="noreferrer">
              anvayaengine.com ↗
            </a>
            <a href={profile.links.fabicon} target="_blank" rel="noreferrer">
              fabiconfacade.com ↗
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('work');
  const [activeStudyId, setActiveStudyId] = useState(caseStudies[0].id);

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

  return (
    <>
      <ScrollLine />
      <Navbar activeSection={activeSection} />

      <div className="container">
        <main>
          <HeroSection onSelectCaseStudy={setActiveStudyId} />
          <WorkSection
            activeStudyId={activeStudyId}
            onSelectStudy={setActiveStudyId}
          />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
        </main>
        <FooterSection />
      </div>
    </>
  );
}

export default App;
