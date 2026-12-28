import { useState } from "react";
import "./App.css";

const skills = [
  { name: "Python", level: "Intermediate", group: "Programming" },
  { name: "C++", level: "Working knowledge", group: "Programming" },
  { name: "JavaScript", level: "Working knowledge", group: "Programming" },
  { name: "React.js", level: "Working knowledge", group: "Frontend" },
  { name: "HTML5", level: "Working knowledge", group: "Frontend" },
  { name: "CSS3", level: "Working knowledge", group: "Frontend" },
  { name: "Core PHP", level: "Project experience", group: "Backend" },
  { name: "MySQL", level: "Project experience", group: "Database" },
];

const projects = [
  {
    number: "01",
    name: "Student Management System",
    type: "Web application",
    description:
      "A student record management application with an admin dashboard and CRUD operations for maintaining student information.",
    stack: ["Core PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ShashankKabir/http-localhost-student_system-course",
    note: "",
    icon: "▤",
  },
  {
    number: "02",
    name: "Amazon Clone",
    type: "Frontend project",
    description:
      "A responsive e-commerce frontend built with reusable React components and React Hooks for managing UI state.",
    stack: ["React.js", "JavaScript", "CSS"],
    github: "https://github.com/ShashankKabir/amazon-clone",
    note: "",
    icon: "▣",
  },
  {
    number: "03",
    name: "Netflix Clone",
    type: "Frontend project",
    description:
      "A personal streaming-platform UI project. Add the exact features, technologies and repository link you implemented.",
    stack: ["Add your actual technologies"],
    github: "https://github.com/ShashankKabir/Netflix-Clone",
    note: "",
    icon: "▶",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Shashank home">
          SC<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Shashank<br /><span>Chaurasia.</span></h1>
            <h2>Python Developer <span className="muted">| B.Tech CSE Graduate</span></h2>
            <p className="hero-description">
              I enjoy building useful software, learning backend development,
              and solving problems with clean, practical code.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore Projects <ArrowIcon /></a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/ShashankKabir" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
              <a href="https://linkedin.com/in/shashankchaurasia-cse" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer workspace">
            <div className="workspace-frame">
              <img src="/coding-screen.jpg" alt="Close-up of colorful source code in a code editor" />
              <div className="workspace-overlay">
                <span>CODE IN PROGRESS</span>
                <strong>Turning ideas<br />into useful software.</strong>
              </div>
            </div>
            <div className="floating-tag tag-python">Python</div>
            <div className="floating-tag tag-api">REST APIs</div>
          </div>
        </section>

        <section className="intro-strip">
          <div><strong>B.Tech CSE</strong><span>Education</span></div>
          <div><strong>Python</strong><span>Primary language</span></div>
          <div><strong>India</strong><span>Location</span></div>
          <div><strong>Fresher</strong><span>Experience level</span></div>
        </section>

        <section className="section-wrap content-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Building my path in <span>software development.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-mark">SC<span>.</span></div>
            <div className="about-text">
              <p>
                I am a Computer Science Engineering graduate interested in Python
                development and software engineering. I have worked on academic
                and personal web projects and enjoy turning ideas into working
                applications.
              </p>
              <p>
                I am strengthening my Python, database and backend development
                skills while looking for an entry-level opportunity where I can
                contribute, learn from a team and grow as a developer.
              </p>
              <div className="about-pills"><span>Problem solving</span><span>Continuous learning</span><span>Team collaboration</span></div>
            </div>
          </div>
        </section>

        <section className="content-section section-alt" id="skills">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">WHAT I WORK WITH</p>
              <h2>Technical <span>skills.</span></h2>
              <p className="section-subtitle">A snapshot of the tools and technologies I have studied or used in projects.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <div className="skill-symbol">{skill.name.slice(0, 1)}</div>
                  <div><h3>{skill.name}</h3><p>{skill.group} · {skill.level}</p></div>
                </article>
              ))}
            </div>
            <div className="learning-note"><span>Currently learning</span> Flask · Django · REST APIs · Git workflows · Testing</div>
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Projects I've <span>worked on.</span></h2>
            <p className="section-subtitle">Replace any notes below with verified project details and repository links before sharing this portfolio.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-topline"><span>PROJECT {project.number}</span><span className="project-icon">{project.icon}</span></div>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {project.github ? (
                  <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View source code <ArrowIcon /></a>
                ) : (
                  <span className="project-note">{project.note}</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="resume-band">
          <div className="section-wrap resume-inner">
            <div><p className="eyebrow">WANT TO KNOW MORE?</p><h2>Let's take a look at my resume.</h2><p>My latest resume is ready to download.</p></div>
            <a className="button button-primary" href="/resume.pdf" download>Download Resume ↓</a>
          </div>
        </section>

        <section className="section-wrap content-section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Let's build something <span>together.</span></h2>
            <p className="section-subtitle">I am open to entry-level Python Developer and Junior Software Developer opportunities.</p>
          </div>
          <div className="contact-card">
            <div><span className="contact-label">EMAIL</span><a href="mailto:shashankchaurasia20@gmail.com">shashankchaurasia20@gmail.com</a></div>
            <div><span className="contact-label">LINKEDIN</span><a href="https://linkedin.com/in/shashankchaurasia-cse" target="_blank" rel="noreferrer">linkedin.com/in/shashankchaurasia-cse <ArrowIcon /></a></div>
            <div><span className="contact-label">GITHUB</span><a href="https://github.com/ShashankKabir" target="_blank" rel="noreferrer">github.com/ShashankKabir <ArrowIcon /></a></div>
            <div><span className="contact-label">LOCATION</span><p>Shahjahanpur, Uttar Pradesh, India</p></div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home">SC<span>.</span></a><p>Designed and built by Shashank Chaurasia · © {new Date().getFullYear()}</p><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
