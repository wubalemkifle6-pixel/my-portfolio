
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "./index.css";
import profilePicture from "./assets/profile.jpg";
import libraryImage from "./assets/projects/library.png";
import schoolImage from "./assets/projects/school.png";
import sydroImage from "./assets/projects/sydro.png";
import sqlAnalysisImage from "./assets/projects/sql-analysis-dashboard.png";
import studentPerformanceImage from "./assets/projects/student-performance.png";
import financeAIImage from "./assets/projects/finance-ai.png";
const projects = [
  {
    number: "01",
    name: "Smart Library & Book Cafe System",
    type: "Smart Library & Book Cafe",
    image: libraryImage,
    description:
      "A library and café management system designed to manage books, members, borrowing activities, and café services.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    status: "In progress",
    link: "https://github.com/wubalemkifle6-pixel/smart-library-caf-system",
    liveDemo: "https://smart-library-caf-system.vercel.app/",
  },
  {
    number: "02",
    name: "School Management System",
    type: "Academic Project",
    image: schoolImage,
    description:
      "A student management application for handling student records, administrator approval, and role-based access.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL"],
    status: "Academic project",
    link: "https://github.com/wubalemkifle6-pixel/SMS",
  },
  {
    number: "03",
    name: "Sydro Application",
    type: "Distributed Systems",
    image: sydroImage,
    description:
      "A group software project exploring Java RMI and client-server communication.",
    technologies: ["Java", "RMI", "Windows Server"],
    status: "Group project",
    link: "https://github.com/wubalemkifle6-pixel/sydro",

  },
 
  {
    number: "07",
    name: "Smart Library Dashboard",
    type: "Library Analytics Dashboard",
    description:
      "An interactive dashboard for analyzing Smart Library and Book Café data using React, Vite, and Chart.js. Designed to display real-time library analytics through the Smart Library API.",
    technologies: ["React", "Vite", "Chart.js", "REST API"],
    status: "In progress",
    link: "https://github.com/wubalemkifle6-pixel/my-portfolio/tree/main/smart-library-dashboard",
  liveDemo: "https://smart-library-sql-analysis.vercel.app/",
  },

  {
    number: "05",
  name: "Student Performance Prediction",
type: "Machine Learning Project",
image: studentPerformanceImage,
    description:
      "A machine learning application that predicts students' final grades and pass/fail outcomes from academic, family, and lifestyle factors, with supportive recommendations.",
    technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
    status: "Deployed",
    link: "https://github.com/wubalemkifle6-pixel/Student_Performance_Prediction",
    liveDemo: "https://studentperformanceprediction-niebuza8vo7zaggxknvdyx.streamlit.app/",
  },
  {
    number: "06",
    name: "AI Personal Finance Management System",
    type: "AI & Machine Learning Project",
    image: financeAIImage,
    description:
      "An AI-powered personal finance application that helps users manage income and expenses, automatically predict transaction categories using machine learning, and analyze financial activities through interactive dashboards.",
    technologies: [
      "Python",
      "Streamlit",
      "SQLite",
      "Pandas",
      "Scikit-learn",
      "Plotly",
    ],
    status: "Deployed",
    link: "https://github.com/wubalemkifle6-pixel/Personal_Finance_Management",
    liveDemo:
      "https://personal-finance-management-tpuuvqug46mkypqvbfls87.streamlit.app/",
  },
];


const skills = [
  { name: "Java", category: "Programming", percent: 95, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "JavaScript", category: "Programming", percent: 89, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", category: "Frontend", percent: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "HTML", category: "Frontend", percent: 99, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", category: "Frontend", percent: 95, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Node.js", category: "Backend basics", percent: 89, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", category: "Backend basics", percent: 85, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "MongoDB", category: "Database", percent: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", category: "Database", percent: 98, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Git & GitHub", category: "Tools", percent: 99, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Java RMI", category: "Distributed systems", percent: 85, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Apply the selected theme.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Animate sections whenever they enter or leave the screen.
  useEffect(() => {
    const animatedElements = document.querySelectorAll(
      ".hero-content, .hero-visual, .section-heading, .about-card, .detail-card, .skill-card, .project-card, .github-callout, .education-card, .contact-info, .contact-form"
    );

    animatedElements.forEach((element) => {
      element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  // Send contact messages using EmailJS.
  const handleContactSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    const formElement = event.currentTarget;

    setSending(true);
    setFormStatus("");
    setEmailSent(false);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus(
        "Email setup is incomplete. Please check your EmailJS settings."
      );
      setSending(false);
      return;
    }

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formElement,
        { publicKey }
      );

      setEmailSent(true);
      setFormStatus(
        "Success! Your message has been sent. Thank you for contacting me!"
      );

      formElement.reset();
    } catch (error) {
      console.error("EmailJS error:", error);

      setFormStatus(
        "Sorry, your message could not be sent. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">W</span>
            <span>
              MyPortfolio<span className="brand-dot">.</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>

            <a
              className="nav-contact"
              href="#contact"
              onClick={closeMenu}
            >
              Contact me ↗
            </a>

            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span aria-hidden="true">
                {theme === "dark" ? "☀️" : "🌙"}
              </span>
              <span className="theme-toggle-label">
                {theme === "dark" ? "Light" : "Dark"} mode
              </span>
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* HOME SECTION */}
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">
                SOFTWARE ENGINEERING STUDENT
              </p>

              <h1 className="hero-title hero-name">
               I am  Wubalem Kifle
              </h1>

              <h2 className="hero-tagline">
                Building idea into{" "}
                <span className="gradient-text">useful software</span>
              </h2>

              <p className="hero-description">
               I'm a Software Engineering student at Wachemo University interested in Java development, web technologies, databases, and building practical software projects.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my projects <span>↗</span>
                </a>

                <a className="button button-secondary" href="#about">
                  About me
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href="https://github.com/wubalemkifle6-pixel"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <span className="social-divider">/</span>

                <a href="#contact">Let&apos;s connect ↗</a>
              </div>
            </div>

            {/* CIRCULAR PROFILE PHOTO */}
            <div className="hero-visual profile-hero-visual">
              <div className="profile-hero-card">
                <div
                  className="profile-hero-glow"
                  aria-hidden="true"
                ></div>

                <img
                  src={profilePicture}
                  alt="Wubalem Kifle"
                  className="hero-profile-photo"
                />

                <div className="profile-hero-caption">
                  <span
                    className="status-dot"
                    aria-hidden="true"
                  ></span>
                  <div>
                    <strong>Wubalem Kifle</strong>
                    <small>Software Engineering Student</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>SCROLL TO DISCOVER</span>
            <a href="#about" aria-label="Scroll to about section">
              ↓
            </a>
            <span className="hero-line"></span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">GET TO KNOW ME</p>
              <h2>
                About <span className="gradient-text">me</span>
              </h2>
              <p className="section-subtitle">
                A student, a problem solver, and a developer in progress.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-card about-intro">
                <p className="eyebrow">MY STORY</p>
                <h3>Learning today. Building for tomorrow.</h3>

                <p>
                  I am a Software Engineering student at Wachemo
                  University, Ethiopia. I enjoy learning how software
                  works and turning ideas into applications that solve
                  real problems.
                </p>

                <p>
                  My learning journey includes Java programming,
                  software design patterns, databases, and modern
                  frontend development. I am also exploring how frontend
                  applications communicate with backend services.
                </p>

                <p>
                  My goal is to keep improving through practical
                  projects, teamwork, and real-world development
                  experience.
                </p>
              </div>

              <div className="about-details">
                <article className="detail-card">
                  <span className="detail-icon">⌘</span>
                  <div>
                    <h3>What I enjoy</h3>
                    <p>
                      Programming, solving problems, designing
                      applications, and learning new technologies.
                    </p>
                  </div>
                </article>

                <article className="detail-card">
                  <span className="detail-icon">⚙</span>
                  <div>
                    <h3>What I&apos;m learning</h3>
                    <p>
                      Java, React, databases, API integration, and good
                      software engineering practices.
                    </p>
                  </div>
                </article>

                <article className="detail-card">
                  <span className="detail-icon">↗</span>
                  <div>
                    <h3>My goal</h3>
                    <p>
                      Gain practical experience, contribute to useful
                      projects, and grow into a professional software
                      developer.
                    </p>
                  </div>
                </article>

                <a
                  className="button button-secondary about-button"
                  href="#contact"
                >
                  Get in touch <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MY TOOLKIT</p>
              <h2>
                Skills &amp;{" "}
                <span className="gradient-text">technologies</span>
              </h2>
              <p className="section-subtitle">
                Technologies I have studied or used in learning and
                academic projects. Percentages are my own estimates.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <div className="skill-heading">
                    <div>
                      <h3>
                        <img
                          src={skill.logo}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          style={{
                            width: "24px",
                            height: "24px",
                            objectFit: "contain",
                            verticalAlign: "middle",
                            marginRight: "9px",
                          }}
                        />
                        {skill.name}
                      </h3>
                      <p>{skill.category}</p>
                    </div>

                    <span className="skill-percent">
                      {skill.percent}%
                    </span>
                  </div>

                  <div
                    className="skill-progress"
                    role="progressbar"
                    aria-label={`${skill.name} self-assessed skill level`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={skill.percent}
                  >
                    <div
                      className="skill-progress-fill"
                      style={{ width: `${skill.percent}%` }}
                    ></div>
                  </div>
                </article>
              ))}
            </div>

            <p className="skills-note">
              My skills are growing through coursework, practice, and
              project development. Update the percentages as your
              experience improves.
            </p>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">
                WHAT I&apos;VE BEEN WORKING ON
              </p>
              <h2>
                Selected <span className="gradient-text">projects</span>
              </h2>
              <p className="section-subtitle">
                Academic and personal projects that support my software
                development journey.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">
                      {project.number}
                    </span>
                    <span className="project-status">
                      {project.status}
                    </span>
                  </div>

                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">
                    {project.description}
                  </p>
{project.image && (
  <div className="project-preview">
    <img
      src={project.image}
      alt={`${project.name} preview`}
      loading="lazy"
    />
    <div className="project-preview-overlay">
      View Project
    </div>
  </div>
)}
                  <div className="tech-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.liveDemo && (
                      <a
                        className="project-link"
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <span>↗</span>
                      </a>
                    )}

                    {project.link && (
                      <a
                        className="project-link"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View on GitHub <span>↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="github-callout">
              <div>
                <p className="eyebrow">MORE CODE, MORE LEARNING</p>
                <h3>Explore my GitHub profile</h3>
                <p>
                  Visit my profile to see available repositories and
                  project updates.
                </p>
              </div>

              <a
                className="button button-primary"
                href="https://github.com/wubalemkifle6-pixel"
                target="_blank"
                rel="noreferrer"
              >
                Visit GitHub ↗
              </a>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section education-section" id="education">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MY LEARNING JOURNEY</p>
              <h2>
                Education &amp;{" "}
                <span className="gradient-text">growth</span>
              </h2>
            </div>

            <div className="education-card">
              <div className="education-icon">⌂</div>

              <div className="education-content">
                <span className="education-label">
                  UNIVERSITY EDUCATION
                </span>
                <h3>Wachemo University</h3>
                <p className="education-degree">Software Engineering</p>
                <p>
                  Studying programming, software design, database
                  systems, distributed systems, and the principles of
                  building reliable software applications.
                </p>
              </div>

              <span className="education-location">Ethiopia</span>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION — EMAILJS CONNECTED */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">LET&apos;S CONNECT</p>
              <h2>
                Have an idea?{" "}
                <span className="gradient-text">Let&apos;s talk.</span>
              </h2>
              <p className="section-subtitle">
                Interested in a project, collaboration, or learning
                opportunity? I would be happy to hear from you.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info">
                <h3>Get in touch</h3>
                <p>
                  You can contact me by email or find my code and
                  project updates on GitHub.
                </p>

                <a
                  className="contact-method"
                  href="mailto:wubalemkifle6@gmail.com"
                >
                  <span className="contact-icon">✉</span>
                  <span>
                    <small>Email</small>
                    <strong>wubalemkifle6@gmail.com</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>

                <a
                  className="contact-method"
                  href="https://github.com/wubalemkifle6-pixel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">⌘</span>
                  <span>
                    <small>GitHub</small>
                    <strong>wubalemkifle6-pixel</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>
              </div>

              <form
                className="contact-form"
                onSubmit={handleContactSubmit}
              >
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="user_name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />

                <label htmlFor="email">Your email</label>
                <input
                  id="email"
                  name="user_email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

                <label htmlFor="message">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me what you have in mind..."
                  required
                ></textarea>

                <button
                  className="button button-primary submit-button"
                  type="submit"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send Message"}
                  {!sending && <span> ↗</span>}
                </button>

                {formStatus && (
                  <p
                    className={`form-note ${
                      emailSent ? "form-success" : "form-error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <a className="brand" href="#home">
            <span className="brand-mark">W</span>
            <span>
              MyPortfolio<span className="brand-dot">.</span>
            </span>
          </a>

          <p>
            Designed and built with React. Always learning, always improving.
          </p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} My Portfolio</span>
          <span>Made with curiosity in Ethiopia.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
