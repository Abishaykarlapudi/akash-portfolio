import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedContent from './AnimatedContent';
import HalftoneReveal from './HalftoneReveal';
import Lanyard from './Lanyard';
import './style.css';

const skillCategories = [
  {
    num: '01',
    category: 'Programming',
    description: 'Python',
    tags: ['Python'],
    percent: '90%'
  },
  {
    num: '02',
    category: 'AI / ML',
    description: 'Machine Learning, Deep Learning fundamentals, Generative AI concepts, Prompt Engineering',
    tags: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Prompt Engineering'],
    percent: '88%'
  },
  {
    num: '03',
    category: 'LLMs & Chatbots',
    description: 'OpenAI API, Dialogflow, Conversational AI',
    tags: ['OpenAI API', 'Dialogflow', 'Conversational AI'],
    percent: '90%'
  },
  {
    num: '04',
    category: 'Development & APIs',
    description: 'Flask, REST API integration, Google Cloud APIs',
    tags: ['Flask', 'REST APIs', 'Google Cloud APIs'],
    percent: '85%'
  },
  {
    num: '05',
    category: 'Tools',
    description: 'Git, TensorFlow',
    tags: ['Git', 'TensorFlow'],
    percent: '84%'
  }
];

const socialLinks = [
  { icon: 'in', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { icon: '✉', label: 'Email', href: 'mailto:saiakashgembali@gmail.com' },
  { icon: '☎', label: 'Phone', href: 'tel:+917013690898' }
];

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' }
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const unlockTimerRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUnlock = () => {
    if (isUnlocking || isUnlocked) return;
    setPullProgress(1);
    setIsUnlocking(true);
    unlockTimerRef.current = window.setTimeout(() => {
      setIsUnlocked(true);
    }, 650);
  };

  useEffect(() => {
    document.body.style.overflow = isUnlocked ? '' : 'hidden';
    if (isUnlocked) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isUnlocked]);

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    };
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Sending...');
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Unable to send message.');
      setStatus(d.message || 'Thank you! Your message has been sent successfully.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus(err.message || 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-shell">
      {!isUnlocked && (
        <div className={`lanyard-gate ${isUnlocking ? 'unlocking' : ''}`} role="dialog" aria-label="Interactive ID Card Entry">
          <div className="lanyard-stage" style={{ width: '100%', height: '600px' }}>
            <Lanyard
              frontImage="/card-front.png"
              backImage="/card-back.png"
              strapImage="/band.png"
              imageFit="cover"
              cardColor="#ffffff"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.3}
              size={0.6}
              anchor="center"
              strapLength={0.5}
              strapColor="#111111"
              strapWidth={0.65}
              metal="silver"
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.5}
              interactive
              intro
              pullThreshold={95}
              onPullProgress={setPullProgress}
              onPullUnlock={handleUnlock}
            />
          </div>
          <div className="lanyard-hud">
            <div className="lanyard-progress-track" aria-hidden="true">
              <div className="lanyard-progress-fill" style={{ width: `${Math.round(pullProgress * 100)}%` }} />
            </div>
            <p className="lanyard-hint">
              {isUnlocking
                ? 'Opening portfolio...'
                : pullProgress >= 0.85
                  ? 'Release to open portfolio ↑'
                  : 'Grab, pull down & release to open'}
            </p>
            <button type="button" className="lanyard-skip" onClick={handleUnlock}>
              Enter directly ↓
            </button>
          </div>
        </div>
      )}

      {(isUnlocking || isUnlocked) && (
        <>
          {/* Navigation Header */}
          <header className="nav">
            <a className="brand" href="#home" aria-label="Sai Akash Gembali home">
              <img src="/sag-logo.svg" alt="SAG Sai Akash Gembali logo" />
            </a>
            <nav aria-label="Primary navigation">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={activeSection === item.id ? 'active' : ''}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a className="resume-btn" href="#contact">
              <span className="download-icon">↓</span> Get in Touch
            </a>
          </header>

          <main>
            {/* Hero Section */}
            <section id="home" className="hero">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
                trigger="mount"
                delay={0.1}
                className="hero-copy"
              >
                <p className="eyebrow hero-eyebrow">Hello, I’m</p>
                <h1>
                  Sai Akash <span>Gembali</span>
                </h1>
                <h2>AI / Machine Learning Engineer</h2>
                <p className="lead">
                  AIML graduate with hands-on project experience in Python, Flask, chatbot development, LLM API
                  integration and prompt engineering. Built an AI mental-health assistant concept and a mining-safety
                  chatbot shortlisted at Smart India Hackathon 2023.
                </p>
                <div className="actions">
                  <a className="btn primary" href="#projects">
                    View My Projects <b>→</b>
                  </a>
                  <a className="btn secondary" href="#contact">
                    Contact Me
                  </a>
                </div>
                <div className="socials">
                  {socialLinks.map(({ icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      aria-label={label}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </AnimatedContent>

              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
                trigger="mount"
                delay={0.22}
                className="hero-visual"
                aria-label="Sai Akash Gembali portrait"
              >
                <div className="halftone-frame" style={{ width: '100%', height: '600px', position: 'relative' }}>
                  <HalftoneReveal
                    src="/profile-photo.png"
                    mode="mono"
                    shape="dot"
                    cellSize={6}
                    angle={45}
                    inkColor="#fdf2f8"
                    paperColor="#120514"
                    revealRadius={75}
                    dotScale={1}
                    contrast={1.1}
                    brightness={0}
                    invert={false}
                    roughness={0}
                    misregistration={0}
                    fit="contain"
                    accentColor="#ff2ea6"
                    softness={0.6}
                    linger={1.2}
                    reverse={false}
                    wander={false}
                    clickBurst
                    intro
                    transparent
                  />
                </div>
              </AnimatedContent>
            </section>

            {/* Feature Highlights Strip */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
              trigger="mount"
              delay={0.32}
              className="feature-strip"
              aria-label="Portfolio highlights"
            >
              <a href="#experience">
                <span className="feature-icon" aria-hidden="true">💼</span>
                <div>
                  <b>Experience</b>
                  <small>AI Intern @ Kodewar &<br />Python Full Stack Intern</small>
                </div>
              </a>
              <a href="#projects">
                <span className="feature-icon" aria-hidden="true">&lt;/&gt;</span>
                <div>
                  <b>Projects</b>
                  <small>SoulConnect, SIH 2023<br />Chatbot & Fruit Detection</small>
                </div>
              </a>
              <a href="#skills">
                <span className="feature-icon" aria-hidden="true">⚙</span>
                <div>
                  <b>Skills</b>
                  <small>Python, OpenAI API,<br />Flask & TensorFlow</small>
                </div>
              </a>
              <a href="#leadership">
                <span className="feature-icon" aria-hidden="true">♟</span>
                <div>
                  <b>Leadership</b>
                  <small>TEDxSRKR, EOC Vice Chair,<br />Prajwalan 2K25 & ACE</small>
                </div>
              </a>
            </AnimatedContent>

            {/* 01 / About Me */}
            <section id="about" className="section about-section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow center">01 / ABOUT ME</p>
                <h2 className="center-heading">Professional Summary & Background</h2>
                <p className="about-intro">
                  AIML graduate with hands-on project experience in Python, Flask, chatbot development, LLM API
                  integration and prompt engineering. Built an AI mental-health assistant concept and a mining-safety
                  chatbot shortlisted at Smart India Hackathon 2023. Pursuing an MBA in Marketing Management to
                  complement technical skills with business understanding.
                </p>
                <div className="about-grid">
                  <div>
                    <b>8.4</b>
                    <span>B.Tech CGPA (SRKR AIML)</span>
                  </div>
                  <div>
                    <b>SIH &apos;23</b>
                    <span>Mining Chatbot Shortlisted</span>
                  </div>
                  <div>
                    <b>200+</b>
                    <span>Students Coordinated (Prajwalan 2K25)</span>
                  </div>
                </div>
              </AnimatedContent>
            </section>

            {/* 02 / Experience */}
            <section id="experience" className="section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow">02 / EXPERIENCE</p>
                <h2>Internship experience</h2>
                <div className="experience-container">
                  <article className="experience-card featured">
                    <div className="project-top">
                      <span className="badge-highlight">CURRENT INTERNSHIP</span>
                      <span>PRESENT</span>
                    </div>
                    <div className="exp-header">
                      <h3>AI Intern</h3>
                      <h4 className="company-title">Kodewar Technologies</h4>
                    </div>
                    <ul className="exp-points">
                      <li>Currently working as an AI Intern, contributing to artificial intelligence and machine learning workflows.</li>
                    </ul>
                    <div className="tags">
                      <span>AI / ML</span>
                      <span>Python</span>
                      <span>LLMs</span>
                      <span>Applied AI</span>
                    </div>
                  </article>

                  <article className="experience-card featured">
                    <div className="project-top">
                      <span className="badge-highlight">INTERNSHIP</span>
                      <span>6 MONTHS · VISAKHAPATNAM</span>
                    </div>
                    <div className="exp-header">
                      <h3>Python Full Stack Intern</h3>
                      <h4 className="company-title">HMI Engineering Solutions</h4>
                    </div>
                    <ul className="exp-points">
                      <li>Worked on Python/Flask web features, API integration, interface updates and debugging.</li>
                    </ul>
                    <div className="tags">
                      <span>Python</span>
                      <span>Flask</span>
                      <span>API Integration</span>
                      <span>Web Features</span>
                      <span>Debugging</span>
                    </div>
                  </article>

                  <article className="experience-card">
                    <div className="project-top">
                      <span className="badge-highlight">INTERNSHIP</span>
                      <span>6 MONTHS</span>
                    </div>
                    <div className="exp-header">
                      <h3>Graphic Designer & Website Manager Intern</h3>
                      <h4 className="company-title">BS Sarees</h4>
                    </div>
                    <ul className="exp-points">
                      <li>Supported website updates, web design and digital visual content.</li>
                    </ul>
                    <div className="tags">
                      <span>Web Design</span>
                      <span>Website Management</span>
                      <span>Graphic Design</span>
                      <span>Digital Content</span>
                    </div>
                  </article>
                </div>
              </AnimatedContent>
            </section>

            {/* 03 / Projects */}
            <section id="projects" className="section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow">03 / PROJECTS</p>
                <h2>Featured projects</h2>
              </AnimatedContent>
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
                className="projects"
              >
                {/* Project 1: SoulConnect */}
                <article className="project featured">
                  <div className="project-top">
                    <span className="badge-highlight">LLM & PROMPT ENGINEERING</span>
                    <span className="project-meta-tag">CONVERSATIONAL AI</span>
                  </div>
                  <h3>SoulConnect — AI Mental Health Assistant</h3>
                  <p className="project-tech-line">
                    <strong>Technologies:</strong> Python, Flask, OpenAI API, Prompt Engineering
                  </p>
                  <ul className="project-points">
                    <li>
                      Built an LLM-powered chatbot concept for context-aware supportive conversations using prompt
                      design and response handling.
                    </li>
                  </ul>
                  <div className="tags">
                    <span>Python</span>
                    <span>Flask</span>
                    <span>OpenAI API</span>
                    <span>Prompt Engineering</span>
                  </div>
                </article>

                {/* Project 2: Coal Mining Safety Chatbot */}
                <article className="project featured">
                  <div className="project-top">
                    <span className="badge-highlight">SIH 2023 SHORTLISTED</span>
                    <span className="project-meta-tag">SMART INDIA HACKATHON</span>
                  </div>
                  <h3>Coal Mining Safety Chatbot — SIH 2023</h3>
                  <p className="project-tech-line">
                    <strong>Technologies:</strong> Dialogflow, Flask, Google Cloud APIs
                  </p>
                  <ul className="project-points">
                    <li>
                      Created a chatbot concept for mining-safety guidance and safety-related queries; shortlisted at
                      Smart India Hackathon 2023.
                    </li>
                  </ul>
                  <div className="tags">
                    <span>Dialogflow</span>
                    <span>Flask</span>
                    <span>Google Cloud APIs</span>
                    <span>Conversational AI</span>
                  </div>
                </article>

                {/* Project 3: Fruit Disease Detection */}
                <article className="project">
                  <div className="project-top">
                    <span className="badge-highlight">COMPUTER VISION / AI & ML</span>
                    <span className="project-meta-tag">IMAGE CLASSIFICATION</span>
                  </div>
                  <h3>Fruit Disease Detection</h3>
                  <p className="project-tech-line">
                    <strong>Technologies:</strong> AI / ML
                  </p>
                  <ul className="project-points">
                    <li>Worked on an image-based project concept to identify fruit diseases using AI/ML methods.</li>
                  </ul>
                  <div className="tags">
                    <span>AI / ML</span>
                    <span>Image Recognition</span>
                    <span>Deep Learning</span>
                  </div>
                </article>
              </AnimatedContent>
            </section>

            {/* 04 / Skills */}
            <section id="skills" className="section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow">04 / SKILLS</p>
                <h2>Technical toolkit & proficiencies</h2>
              </AnimatedContent>
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
                className="skill-grid"
              >
                {skillCategories.map((s) => (
                  <article key={s.num}>
                    <span className="number">{s.num}</span>
                    <h3>{s.category}</h3>
                    <p>{s.description}</p>
                    <div className="tags" style={{ marginTop: '15px' }}>
                      {s.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="bar">
                      <i style={{ width: s.percent }} />
                    </div>
                  </article>
                ))}
              </AnimatedContent>
            </section>

            {/* 05 / Education */}
            <section id="education" className="section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow">05 / EDUCATION</p>
                <h2>Academic foundation</h2>
                <div className="education-container">
                  <article className="project featured">
                    <div className="project-top">
                      <span className="badge-highlight">MBA (ONLINE) · PURSUING</span>
                      <span>2026 — PRESENT</span>
                    </div>
                    <h3>Andhra University</h3>
                    <p className="degree-title">MBA, Marketing Management</p>
                    <div className="education-metrics">
                      <div className="metric-badge">
                        <strong>Status:</strong> Pursuing
                      </div>
                      <div className="metric-badge">
                        <strong>Format:</strong> Online
                      </div>
                    </div>
                    <div className="tags">
                      <span>Marketing Management</span>
                      <span>Business Strategy</span>
                      <span>Tech + Business</span>
                    </div>
                  </article>

                  <article className="project featured">
                    <div className="project-top">
                      <span className="badge-highlight">BACHELOR OF TECHNOLOGY</span>
                      <span>2026</span>
                    </div>
                    <h3>SRKR Engineering College</h3>
                    <p className="degree-title">B.Tech, Artificial Intelligence & Machine Learning</p>
                    <div className="education-metrics">
                      <div className="metric-badge">
                        <strong>CGPA:</strong> 8.4
                      </div>
                      <div className="metric-badge">
                        <strong>Specialization:</strong> AI & ML
                      </div>
                    </div>
                    <div className="tags">
                      <span>Artificial Intelligence</span>
                      <span>Machine Learning</span>
                      <span>Deep Learning</span>
                      <span>Generative AI</span>
                    </div>
                  </article>

                  <article className="project">
                    <div className="project-top">
                      <span className="badge-highlight">DIPLOMA</span>
                      <span>2023</span>
                    </div>
                    <h3>Government Polytechnic College, Srikakulam</h3>
                    <p className="degree-title">Diploma, Computer Science Engineering</p>
                    <div className="education-metrics">
                      <div className="metric-badge">
                        <strong>Score:</strong> 84%
                      </div>
                      <div className="metric-badge">
                        <strong>Stream:</strong> Computer Science
                      </div>
                    </div>
                    <div className="tags">
                      <span>Computer Science</span>
                      <span>Programming</span>
                      <span>Software Foundations</span>
                    </div>
                  </article>
                </div>
              </AnimatedContent>
            </section>

            {/* 06 / Leadership & Event Experience */}
            <section id="leadership" className="section">
              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
              >
                <p className="eyebrow">06 / LEADERSHIP & EVENT EXPERIENCE</p>
                <h2>Leadership & activities</h2>
                <div className="cert-list">
                  <div className="leadership-card featured">
                    <div className="leadership-header">
                      <div>
                        <h3>TEDxSRKR Engineering College — Event Organizer</h3>
                        <span className="org-sub">SRKR Engineering College · March 26</span>
                      </div>
                    </div>
                    <ul className="project-points" style={{ marginTop: '15px' }}>
                      <li>Supported planning, coordination and execution of the event held on March 26.</li>
                    </ul>
                    <div className="tags">
                      <span>Event Planning</span>
                      <span>Coordination</span>
                      <span>Execution</span>
                    </div>
                  </div>

                  <div className="leadership-card featured">
                    <div className="leadership-header">
                      <div>
                        <h3>Vice Chair — Event Organizing Club, SRKR</h3>
                        <span className="org-sub">SRKR Engineering College</span>
                      </div>
                    </div>
                    <ul className="project-points" style={{ marginTop: '15px' }}>
                      <li>Supported event planning, volunteer coordination and on-ground execution.</li>
                    </ul>
                    <div className="tags">
                      <span>Leadership</span>
                      <span>Volunteer Coordination</span>
                      <span>On-Ground Ops</span>
                    </div>
                  </div>

                  <div className="leadership-card">
                    <div className="leadership-header">
                      <div>
                        <h3>Coordinator & Treasurer — Prajwalan 2K25</h3>
                        <span className="org-sub">National-Level Hackathon · 200+ Students</span>
                      </div>
                    </div>
                    <ul className="project-points" style={{ marginTop: '15px' }}>
                      <li>
                        Supported national-level hackathon coordination and financial management; coordinated
                        participation of 200+ students.
                      </li>
                    </ul>
                    <div className="tags">
                      <span>Hackathon Coordination</span>
                      <span>Financial Management</span>
                      <span>200+ Participants</span>
                    </div>
                  </div>

                  <div className="leadership-card">
                    <div className="leadership-header">
                      <div>
                        <h3>Senior Body Member — Association of Computer Engineers (ACE)</h3>
                        <span className="org-sub">Student Technical Organization</span>
                      </div>
                    </div>
                    <ul className="project-points" style={{ marginTop: '15px' }}>
                      <li>Contributed to student technical activities and event coordination.</li>
                    </ul>
                    <div className="tags">
                      <span>Technical Activities</span>
                      <span>Student Community</span>
                      <span>Event Coordination</span>
                    </div>
                  </div>
                </div>
              </AnimatedContent>
            </section>

            {/* 07 / Contact */}
            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              blur={0}
              stagger={0.08}
              threshold={0.1}
              id="contact"
              className="section contact"
            >
              <div>
                <p className="eyebrow">07 / CONTACT</p>
                <h2>Have a project or opportunity?</h2>
                <p>
                  I am open to AI/ML engineering roles, Python/Flask development, and opportunities where I can combine
                  technical AI skills with business understanding.
                </p>
                <div className="contact-info">
                  <span>
                    ✉ <a href="mailto:saiakashgembali@gmail.com">saiakashgembali@gmail.com</a>
                  </span>
                  <span>
                    ☎ <a href="tel:+917013690898">+91-7013690898</a>
                  </span>
                  <span>
                    📍 Bhimavaram, Andhra Pradesh
                  </span>
                  <span>
                    🔗 <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn Profile</a>
                  </span>
                </div>
              </div>

              <form onSubmit={submit}>
                <div className="row">
                  <label>
                    Name
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      required
                    />
                  </label>
                  <label>
                    Email
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your Email"
                      required
                    />
                  </label>
                </div>
                <label>
                  Subject
                  <input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject of your message"
                    required
                  />
                </label>
                <label>
                  Message
                  <textarea
                    rows="5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    required
                  />
                </label>
                <button className="btn primary" type="submit" disabled={loading}>
                  {loading ? 'Sending...' : 'Send message ↗'}
                </button>
                {status && <p className="success">{status}</p>}
              </form>
            </AnimatedContent>
          </main>

          <footer>
            <span>© 2026 Sai Akash Gembali · AI / Machine Learning Engineer</span>
            <span>Built with React + Node.js/Express + MongoDB</span>
          </footer>
        </>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
