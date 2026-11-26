import "./App.css";

function Header() {
  return (
    <header>
      <h1>Sanjay S</h1>
      <p>Future Software Engineer</p>

      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I am a Computer Science student interested in programming and software
        development.
      </p>
    </section>
  );
}

function ProjectCard({ title, description }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>

      <div className="project-list">
        <ProjectCard
          title="Library Dashboard"
          description="Library usage analytics application."
        />

        <ProjectCard
          title="CarbonTrack"
          description="Household carbon footprint calculator."
        />

        <ProjectCard
          title="Student Dashboard"
          description="Student academic information system."
        />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <p>Email: student@example.com</p>
      <p>GitHub: github.com/yourusername</p>
    </section>
  );
}

function App() {
  return (
    <div>
      <Header />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
