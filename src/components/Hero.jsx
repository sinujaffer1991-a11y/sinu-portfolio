function Hero() {
  return (
    <section id="home" className="hero">
        <img src="/profile.jpg" alt="Sinu Seriya" className="hero-photo" />
      <p className="hero-small">Hello, I am</p>
      <h1>Sinu Seriya</h1>
      <h2>Frontend Developer Intern</h2>
      <p className="hero-text">
        I am doing my internship as a Frontend Developer at Square Bracket Innovation LLP.
        I have completed the NSDC AI PHP Full Stack course from Avodha,
        and I build clean and responsive websites.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn-primary">
          View Projects
        </a>
        <a href="#contact" className="btn-secondary">
          Contact Me
        </a>
        <a href="/resume.pdf" download className="btn-secondary">
  Download Resume
</a>
      </div>
    </section>
  );
}

export default Hero;