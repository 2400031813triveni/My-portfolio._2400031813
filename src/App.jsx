import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Server,
  Terminal,
  X,
} from 'lucide-react';
import profileImage from './assets/profile-new.jpg';

const email = 'lakshmitrivenivattigunta@gmail.com';
const linkedinUrl = '';
const githubUrl = '';

const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

const skills = [
  { name: 'Java', icon: Code2, category: 'Languages' },
  { name: 'C Programming', icon: Terminal, category: 'Languages' },
  { name: 'Python Basics', icon: Terminal, category: 'Languages' },
  { name: 'SQL', icon: Database, category: 'Languages' },
  { name: 'HTML', icon: Code2, category: 'Frontend' },
  { name: 'CSS', icon: Code2, category: 'Frontend' },
  { name: 'JavaScript', icon: Code2, category: 'Frontend' },
  { name: 'Spring Boot', icon: Server, category: 'Backend' },
  { name: 'MySQL', icon: Database, category: 'Database' },
  { name: 'Microservices', icon: Server, category: 'Architecture' },
  { name: 'Backend Development', icon: Server, category: 'Backend' },
  { name: 'Cloud Computing', icon: Cloud, category: 'Cloud' },
];

const projects = [
  {
    number: '01',
    title: 'OmniStock',
    subtitle: 'Inventory Management System',
    description:
      'A microservices-based inventory platform for managing products, warehouses, stock and orders across distributed services.',
    details: ['API Gateway', 'Service Discovery', 'JWT Authentication', 'MySQL'],
    tech: ['React', 'Java', 'Spring Boot', 'Microservices', 'JWT', 'MySQL', 'Eureka'],
  },
  {
    number: '02',
    title: 'Azure Cloud',
    subtitle: 'Cloud Learning Projects',
    description:
      'Practical exploration of Microsoft Azure concepts, including web app deployment, staging environments, scaling and cloud resilience.',
    details: ['Web App Deployment', 'Staging Slots', 'Scaling', 'Cloud Resilience'],
    tech: ['Microsoft Azure', 'Cloud Computing'],
  },
  {
    number: '03',
    title: 'Programming Practice',
    subtitle: 'Frontend, Backend & Fundamentals',
    description:
      'A collection of learning exercises focused on Java, C, SQL, problem-solving and core software development concepts.',
    details: ['Java Exercises', 'C Programming', 'SQL Practice', 'Core Fundamentals'],
    tech: ['Java', 'C', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
];

const certificates = [
  {
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    code: 'AZ-900',
    image: '/certifications/azure-az900.png',
  },
  {
    title: 'Scrum for Operations & DevOps Fundamentals',
    issuer: 'Scrum Study',
    code: 'SODFC',
    image: '/certifications/scrum-operations-devops.png',
  },
  {
    title: 'Avatrix Global Certification',
    issuer: 'Avatrix Global',
    code: 'Certificate',
    image: '/certifications/avatrix-global.png',
  },
];

function Loader() {
  return (
    <div className="loader" aria-label="Loading portfolio">
      <div className="loader-mark">LT</div>
      <div className="loader-line"><span /></div>
    </div>
  );
}

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="brand" href="#home" aria-label="Lakshmi Triveni home">
          <span className="brand-mark">LT</span>
          <span>LAKSHMI TRIVENI</span>
        </a>
        <nav className={`nav-links${menuOpen ? ' nav-links-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'nav-link nav-link-active' : 'nav-link'}
              aria-current={activeSection === item.id ? 'page' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-contact" href="#contact">
          Get in touch <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links${compact ? ' social-links-compact' : ''}`} aria-label="Social profiles">
      {linkedinUrl && (
        <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
      )}
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
      )}
      <a href={`mailto:${email}`} aria-label="Email"><Mail size={17} /></a>
    </div>
  );
}

function SectionTitle({ index, label, title, copy }) {
  return (
    <div className="section-title reveal">
      <div className="section-kicker"><span>{index}</span>{label}</div>
      <div className="section-title-row">
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid page-shell">
        <div className="hero-copy reveal">
          <div className="hero-badge"><span /> Aspiring Software Developer</div>
          <h1>
            <span>Building</span>
            <strong>Innovative</strong>
            <span>Digital</span>
            <b>Solutions</b>
          </h1>
          <p className="hero-description">
            I am Lakshmi Triveni, a Computer Science Engineering student passionate about
            Java development, backend technologies, and building meaningful software solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowRight size={17} />
            </a>
            <a className="button button-secondary" href="#contact">
              Contact me <ArrowUpRight size={17} />
            </a>
          </div>
          <SocialLinks />
        </div>

        <div className="hero-visual reveal">
          <div className="visual-ring ring-one" aria-hidden="true" />
          <div className="visual-ring ring-two" aria-hidden="true" />
          <div className="portrait-panel">
            <img src={profileImage} alt="Lakshmi Triveni" fetchPriority="high" />
          </div>
          <div className="floating-card focus-card">
            <span>Current Focus</span>
            <strong>Java · Backend · Cloud</strong>
          </div>
          <div className="floating-card status-card">
            <span className="status-dot" />
            <div><small>Available for</small><strong>Internships</strong></div>
          </div>
          <div className="orbit-label label-one" aria-hidden="true">01</div>
          <div className="orbit-label label-two" aria-hidden="true">LT</div>
        </div>
      </div>
      <a className="scroll-line" href="#about"><span />Scroll to explore</a>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="page-shell">
        <SectionTitle
          index="01"
          label="About"
          title="Curious by nature. Focused by choice."
          copy="A clear path through learning, building and growing."
        />
        <div className="about-grid">
          <div className="about-portrait reveal">
            <img src={profileImage} alt="Lakshmi Triveni portrait" loading="lazy" />
            <div className="portrait-caption">
              <span>Computer Science</span>
              <strong>Engineering Student</strong>
            </div>
          </div>
          <div className="about-copy reveal">
            <p className="about-lead">
              I&apos;m Lakshmi Triveni, a third-year Computer Science Engineering student specializing in Cloud Computing.
            </p>
            <p>
              I enjoy Java development, backend technologies, SQL and building complete software experiences.
              My approach is to understand a problem deeply, learn the right tools and create practical,
              maintainable solutions.
            </p>
            <p>
              My career goal is to grow as a Java backend developer and software engineer while contributing
              to meaningful products and placement opportunities.
            </p>
            <a className="text-link" href="#contact">
              Let&apos;s start a conversation <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="about-meta reveal">
            <article>
              <span>Education</span>
              <strong>B.Tech, Computer Science Engineering</strong>
              <small>Cloud Computing specialization</small>
            </article>
            <article>
              <span>Focus</span>
              <strong>Java &amp; Backend Development</strong>
              <small>Spring Boot · REST APIs · Microservices</small>
            </article>
            <article>
              <span>Goal</span>
              <strong>Software Developer</strong>
              <small>Seeking internships and opportunities</small>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-shell">
        <SectionTitle
          index="02"
          label="Skills"
          title="My technical toolkit."
          copy="Technologies and concepts I am learning and applying."
        />
        <div className="skills-grid">
          {skills.map(({ name, icon: Icon, category }, index) => (
            <article className="skill-card reveal" key={name}>
              <div className="skill-card-top">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <Icon size={20} />
              </div>
              <h3>{name}</h3>
              <p>{category}</p>
              <div className="skill-line"><span /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects">
      <div className="page-shell">
        <SectionTitle
          index="03"
          label="Projects"
          title="Selected work."
          copy="Actual academic and technical projects from my portfolio."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-card-head">
                <span>{project.number}</span>
                <ArrowUpRight size={20} />
              </div>
              <p className="project-subtitle">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-details">
                {project.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <div className="project-tech">
                {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-footer"><span /> Academic / learning project</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="section education-section" id="education">
      <div className="page-shell">
        <SectionTitle
          index="04"
          label="Education"
          title="Academic foundation."
          copy="A path centered on computing, cloud technologies and software."
        />
        <div className="education-timeline reveal">
          <div className="timeline-node"><GraduationCap size={21} /></div>
          <div className="timeline-card">
            <span>Third Year · Currently Pursuing</span>
            <h3>Bachelor of Technology</h3>
            <p>Computer Science Engineering</p>
            <div className="timeline-tags">
              <span>Cloud Computing</span>
              <span>Software Development</span>
            </div>
          </div>
        </div>

        <div className="certification-block">
          <SectionTitle
            index="05"
            label="Certifications"
            title="Learning milestones."
          />
          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <article className="certificate-card reveal" key={certificate.title}>
                <div className="certificate-preview">
                  <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
                </div>
                <div className="certificate-info">
                  <span>{certificate.code}</span>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name');
    const replyTo = form.get('email');
    const message = form.get('message');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${replyTo}\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email app with a prepared message.');
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="page-shell">
        <SectionTitle index="06" label="Contact" title="Let&apos;s create something valuable." />
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <p className="contact-kicker">Open to opportunities</p>
            <h2>Have an idea or a role in mind?</h2>
            <p>
              I&apos;m open to software development internships, placement opportunities
              and conversations about Java, backend and cloud technologies.
            </p>
            <a className="email-card" href={`mailto:${email}`}>
              <span><Mail size={18} /></span>
              <div><small>Email me</small><strong>{email}</strong></div>
              <ArrowUpRight size={18} />
            </a>
            <SocialLinks compact />
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required />
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Tell me about the opportunity..." required />
            <button className="button button-primary" type="submit">
              Send message <ArrowUpRight size={17} />
            </button>
            <p className="form-status" role="status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer({ showBackToTop }) {
  return (
    <footer className="footer">
      <div className="page-shell footer-inner">
        <a className="footer-brand" href="#home">LAKSHMI TRIVENI</a>
        <p>Designed &amp; Developed by Lakshmi Triveni</p>
        <div className="footer-links">
          <SocialLinks compact />
          {showBackToTop && (
            <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={16} /></a>
          )}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 650);
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.08, 0.25, 0.5] },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const handleScroll = () => setShowBackToTop(window.scrollY > 700);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      sectionObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {!loaded && <Loader />}
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer showBackToTop={showBackToTop} />
    </>
  );
}
