import React, { useState, useEffect, useRef, useCallback } from 'react';
import './index.css';

/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const SKILLS = [
  {
    icon: 'code',
    title: 'Languages',
    items: ['C++', 'Java', 'C', 'Python', 'HTML / CSS', 'SQL'],
  },
  {
    icon: 'web',
    title: 'Frameworks & Tools',
    items: ['Django', 'AWS GitHub', 'n8n (No-Code)', 'Node.js'],
  },
  {
    icon: 'cloud',
    title: 'Cloud (AWS)',
    items: ['EC2 & VPC', 'S3 & RDS', 'Lambda & API Gateway', 'ALB / NAT GW / IAM'],
  },
  {
    icon: 'psychology',
    title: 'Soft Skills',
    items: ['Problem-Solving', 'Adaptability', 'Time Management', 'Team Collaboration'],
  },
];
const PROJECTS = [
  {
    tag: 'AWS VPC / EC2 / ALB / IAM',
    title: 'Designing Scalable AWS Infrastructure',
    desc: 'Built a scalable, secure two-tier AWS architecture with VPC, public/private subnets, ALB, NAT Gateway, security groups and NACLs — focused on high availability, fault tolerance and cost-effective infra management.',
    gradient: 'linear-gradient(135deg,rgba(236,91,19,.18),rgba(249,115,22,.15))',
    icon: 'cloud_upload',
    image: '/aws-infra.png',
    link: '#',
    githubLink: 'https://github.com/Izhar999/aws-nginx-alb-setup',
  },
  {
    tag: 'n8n / OpenRouter / Google Sheets',
    title: 'AI Automation Agent (No-Code)',
    desc: 'No-code AI agent using n8n, OpenRouter chat models and Google Sheets to enable smart automation, AI-powered conversations, public chat sharing and seamless data workflows without traditional programming.',
    gradient: 'linear-gradient(135deg,rgba(249,115,22,.15),rgba(236,91,19,.18))',
    icon: 'smart_toy',
    image: '/ai-agent.png',
    link: '#',
    githubLink: 'https://github.com/Izhar999/No-Code-AI-Agent-project/tree/main',
  },
  {
    tag: 'AWS S3 / Lambda / API Gateway / Node.js',
    title: 'Resume Screening Web App (Serverless)',
    desc: 'Serverless web app to auto-screen resumes and generate job-match scores with highlighted keywords. Static frontend on S3, backend on Lambda (Node.js) via API Gateway — scalable, secure and low-cost.',
    gradient: 'linear-gradient(135deg,rgba(236,91,19,.12),rgba(234,88,12,.12))',
    icon: 'description',
    image: '/serverless-app.png',
    link: '#',
    githubLink: 'https://github.com/Izhar999/aws-resume-screening-setup',
  },
];

const CERTIFICATES = [
  {
    icon: 'cloud_done',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Apr 2025',
    link: 'https://drive.google.com/file/d/1uuWHqg2CMG4LwVu_98JtkHhEA-tolZCu/view?usp=drive_link',
  },
  {
    icon: 'auto_awesome',
    title: 'Build Generative AI Apps & Solutions',
    issuer: 'InfosysSpringboard',
    date: 'Aug 2025',
    link: 'https://drive.google.com/file/d/136_9tnu4F0bylt05NwYVNzC3EhdLV1gj/view?usp=drive_link',
  },
  {
    icon: 'neurology',
    title: 'Master Generative AI & Gen AI Tools',
    issuer: 'InfosysSpringboard',
    date: 'Aug 2025',
    link: 'https://drive.google.com/file/d/1K_tqadPTuv58VLKeeFMn2DW19uKfLxH6/view?usp=drive_link',
  },
  {
    icon: 'computer',
    title: 'Cloud Computing with AWS',
    issuer: 'CypherSchools (Training)',
    date: 'Jun – Jul 2025',
    link: 'https://drive.google.com/file/d/1TPNEurZ82ns3B9kHkLKVrm5tEAz1GJ5b/view?usp=drive_link',
  },
];

const EDUCATION = [
  {
    icon: 'school',
    year: 'Aug 2023 – May 2027',
    institution: 'Lovely Professional University',
    degree: 'B.Tech — Computer Science & Engineering',
    description: 'CGPA: 7.7 · Punjab, India. Specializing in Cloud Computing and modern software architectures. Active in technical clubs and cloud hackathons.',
  },
  {
    icon: 'import_contacts',
    year: 'Apr 2020 – Mar 2022',
    institution: 'L.P. Shahi Degree College',
    degree: 'Intermediate — PCM',
    description: 'Percentage: 74% · Muzaffarpur, Bihar. Focused on advanced Mathematics, Physics and Chemistry fundamentals.',
  },
  {
    icon: 'auto_stories',
    year: 'Apr 2019 – Mar 2020',
    institution: 'Holy Mission Sr. Sec. School',
    degree: 'Matriculation (SSC)',
    description: 'Percentage: 73% · Muzaffarpur, Bihar. Strong foundation in science and mathematics.',
  },
];

/* ═══════════════════════════════════════════
   HOOKS
═══════════════════════════════════════════ */

/** Dark-mode toggle with localStorage persistence */
function useDark() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);
  return [dark, () => setDark(d => !d)];
}

/**
 * useReveal — attaches an IntersectionObserver to a ref.
 * When the element crosses into the viewport, `.visible` is added.
 * @param {number} threshold – 0-1, fraction of element that must be visible
 */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/** Typing effect — cycles through an array of strings */
function useTyping(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout;
    if (!deleting) {
      if (charIdx < word.length) {
        timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }
    setDisplay(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/** Animated number counter (counts from 0 to target once visible) */
function CountUp({ target, suffix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const isSymbol = isNaN(parseInt(target));
        if (isSymbol) { setValue(target); obs.unobserve(el); return; }
        const end = parseInt(target);
        const duration = 1200;
        const step = 16;
        const steps = duration / step;
        const inc = end / steps;
        let cur = 0;
        const timer = setInterval(() => {
          cur += inc;
          if (cur >= end) { cur = end; clearInterval(timer); }
          setValue(Math.floor(cur));
        }, step);
        obs.unobserve(el);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{value}{suffix}</span>;
}

/* ═══════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════ */
function Navbar({ dark, toggleDark }) {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ position: 'relative' }}>
      <nav className="navbar">
        <a href="#" className="navbar-brand">
          <span className="material-symbols-outlined brand-icon">cloud_done</span>
          IH
        </a>
        <ul className="navbar-links">
          {NAV_LINKS.map(l => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="navbar-actions">
          <button className="theme-btn" onClick={toggleDark} aria-label="Toggle theme">
            <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>
              {dark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <a href="/izhar-new-resume122.pdf" target="_blank" rel="noopener noreferrer" className="btn-resume">Resume</a>
        </div>
        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
        </button>
      </nav>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <button className="theme-btn" onClick={toggleDark} style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>
            {dark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════
   HERO
═══════════════════════════════════════════ */
function Hero() {
  const typedRole = useTyping([
    'AWS Cloud Engineer',
    'Serverless Developer',
    'No-Code AI Builder',
    'Problem Solver',
    'B.Tech CSE Student',
  ]);

  return (
    <section className="hero" id="hero">
      {/* ambient orbs */}
      <div className="hero-orb hero-orb-a" />
      <div className="hero-orb hero-orb-b" />

      {/* Avatar */}
      <div className="hero-avatar-wrap" style={{ animation: 'bounceIn 0.8s ease both' }}>
        <div className="hero-avatar-glow" />
        <div className="hero-avatar">
          <div className="hero-avatar-inner">
            <img
              src="/guddu.jpg"
              alt="Md Izharul Hassan"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="hero-content" style={{ animation: 'fadeInUp 0.8s ease 0.25s both' }}>
        <h1 className="hero-name">Md Izharul Hassan</h1>

        {/* Typing role */}
        <p className="hero-role">
          {typedRole}<span className="typing-cursor" />
        </p>

        <p className="hero-sub">B.Tech CSE Student @ Lovely Professional University</p>

        <div className="hero-badges" style={{ animation: 'fadeInUp 0.8s ease 0.45s both' }}>
          {['☁️ AWS', '🐍 Python', '⚙️ Django', '🤖 No-Code AI'].map(b => (
            <span className="badge" key={b}>{b}</span>
          ))}
        </div>

        <div className="hero-cta" style={{ animation: 'fadeInUp 0.8s ease 0.6s both' }}>
          <a href="#contact" className="btn-primary">
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>waving_hand</span>
            Let's Connect
          </a>
          <a href="#projects" className="btn-secondary">
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>play_circle</span>
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   ABOUT
═══════════════════════════════════════════ */
function About() {
  const leftRef = useReveal(0.15);
  const rightRef = useReveal(0.15);

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Text */}
          <div className="about-text reveal reveal-left" ref={leftRef}>
            <p className="section-label">Who I Am</p>
            <h2 className="section-heading">
              <span className="material-symbols-outlined icon">person_search</span>
              About Me
            </h2>
            <div className="section-divider" />
            <p>
              I am a dedicated B.Tech Computer Science student (CGPA: 7.7) at Lovely Professional
              University with a strong passion for cloud engineering and serverless architectures.
              I build scalable AWS solutions, craft AI-powered automation workflows and love turning
              complex problems into clean, efficient systems.
            </p>
            <p>
              Hands-on with AWS EC2, VPC, Lambda, S3, RDS and API Gateway. Experienced in building
              no-code AI agents using n8n and OpenRouter. Open to internship &amp; collaboration
              opportunities in cloud, DevOps or backend development.
            </p>
            <div className="about-stats">
              {[
                { value: 3, suffix: '+', label: 'Projects Built' },
                { value: 7, suffix: '.7', label: 'CGPA at LPU' },
                { value: 4, suffix: '+', label: 'Certificates' },
                { value: '∞', suffix: '', label: 'Curiosity' },
              ].map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-value">
                    <CountUp target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote card */}
          <div className="about-quote-card reveal reveal-right" ref={rightRef}>
            "Technology is best when it brings people together."
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SKILLS
═══════════════════════════════════════════ */
function Skills() {
  const headRef = useReveal(0.2);

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        {/* Section heading */}
        <div className="section-centered reveal reveal-up" ref={headRef}>
          <p className="section-label">What I Know</p>
          <h2 className="section-heading">Technical Expertise</h2>
          <div className="section-divider" />
        </div>

        {/* Cards with stagger */}
        <div className="skills-grid">
          {SKILLS.map((s, i) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const ref = useReveal(0.1);
            return (
              <div
                className={`skill-card reveal reveal-up stagger-${i + 1}`}
                ref={ref}
                key={s.title}
              >
                <div className="skill-card-icon">
                  <span className="material-symbols-outlined">{s.icon}</span>
                </div>
                <h3>{s.title}</h3>
                <ul className="skill-list">
                  {s.items.map(item => (
                    <li key={item}><span className="skill-dot" />{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PROJECTS
═══════════════════════════════════════════ */
function Projects() {
  const headRef = useReveal(0.2);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="projects-header reveal reveal-up" ref={headRef}>
          <div>
            <p className="section-label">What I've Built</p>
            <h2 className="section-heading">Featured Projects</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.35rem', fontSize: '0.95rem' }}>
              Hands-on work demonstrating my technical capabilities.
            </p>
          </div>
          <a href="#" className="view-all-link">
            View All&nbsp;<span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span>
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const ref = useReveal(0.1);
            return (
              <div
                className={`project-card reveal reveal-up stagger-${i + 1}`}
                ref={ref}
                key={p.title}
              >
                <div className="project-thumb" style={p.image ? { backgroundImage: `url(${p.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: p.gradient }}>
                  {!p.image && <span className="material-symbols-outlined">{p.icon}</span>}
                  <div className="project-thumb-overlay">
                    <a href={p.link} className="project-thumb-btn">
                      <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>link</span>Demo
                    </a>
                    <a href={p.githubLink || '#'} target="_blank" rel="noreferrer" className="project-thumb-btn">
                      <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>terminal</span>Code
                    </a>
                  </div>
                </div>
                <div className="project-body">
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CERTIFICATES
═══════════════════════════════════════════ */
function Certificates() {
  const headRef = useReveal(0.2);

  return (
    <section className="section certs-section" id="certificates">
      <div className="container">
        <div className="reveal reveal-up" ref={headRef}>
          <p className="section-label">Achievements</p>
          <h2 className="section-heading">
            <span className="material-symbols-outlined icon">workspace_premium</span>
            Certificates
          </h2>
          <div className="section-divider" />
        </div>

        <div className="certs-grid">
          {CERTIFICATES.map((c, i) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const ref = useReveal(0.1);
            return (
              <a
                href={c.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className={`cert-card reveal reveal-scale stagger-${i + 1}`}
                ref={ref}
                key={c.title}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="material-symbols-outlined cert-icon">{c.icon}</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>open_in_new</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
                {c.date && <p style={{ fontSize: '0.72rem', marginTop: '0.3rem', color: 'var(--primary)', fontWeight: 700 }}>{c.date}</p>}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   EDUCATION
═══════════════════════════════════════════ */
function Education() {
  const headRef = useReveal(0.2);

  return (
    <section className="section" id="education">
      <div className="container">
        <div className="reveal reveal-up" ref={headRef}>
          <p className="section-label">My Journey</p>
          <h2 className="section-heading">Education</h2>
          <div className="section-divider" />
        </div>

        <div className="timeline">
          {EDUCATION.map((e, i) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const ref = useReveal(0.15);
            const dir = i % 2 === 0 ? 'reveal-left' : 'reveal-right';
            return (
              <div
                className={`timeline-item reveal ${dir} stagger-${i + 1}`}
                ref={ref}
                key={e.institution}
              >
                <div className="timeline-dot">
                  <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{e.icon}</span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-year">{e.year}</div>
                  <h3>{e.institution}</h3>
                  <p className="timeline-degree">{e.degree}</p>
                  <p>{e.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════ */
function Contact() {
  const leftRef = useReveal(0.15);
  const rightRef = useReveal(0.15);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/izharulhassan7781@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message
        })
      });

      if (response.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch (error) {
      alert("Could not send the message. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-inner">
          {/* Left */}
          <div className="contact-info reveal reveal-left" ref={leftRef}>
            <p className="section-label">Get In Touch</p>
            <h2>Let's build something <span>epic</span>.</h2>
            <p>
              Currently open to internship opportunities and cloud-based collaborations.
              Reach out and let's discuss how I can add value to your team.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>mail</span>
                </div>
                <div className="contact-item-text">
                  <strong>Email</strong>
                  <a href="mailto:izharulhassan7781@gmail.com">izharulhassan7781@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>location_on</span>
                </div>
                <div className="contact-item-text">
                  <strong>Location</strong>
                  <span>Phagwara, Punjab, India</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>phone</span>
                </div>
                <div className="contact-item-text">
                  <strong>Mobile</strong>
                  <a href="tel:+917781975890">+91-7781975890</a>
                </div>
              </div>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/md-izharul" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
              <a href="https://github.com/Izhar999" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card reveal reveal-right" ref={rightRef}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', animation: 'bounceIn .5s ease' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '3.5rem', color: 'var(--primary)' }}>check_circle</span>
                <p style={{ fontWeight: 700, marginTop: '1rem', fontSize: '1.1rem' }}>Message sent!</p>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem' }}>I'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="How can I help you?" rows={5} value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <span className="material-symbols-outlined">cloud_done</span>
        Md Izharul Hassan
      </div>
      <p>© {new Date().getFullYear()} Md Izharul Hassan · Built with React &amp; Vite · Aspiring Cloud Engineer</p>
    </footer>
  );
}

/* ═══════════════════════════════════════════
   APP
═══════════════════════════════════════════ */
export default function App() {
  const [dark, toggleDark] = useDark();
  return (
    <>
      <Navbar dark={dark} toggleDark={toggleDark} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
