function Skills() {
  const skills = [
    "PHP",
    "MySQL",
    "HTML5",
    "CSS3",
    "JavaScript",
    "Bootstrap",
    "jQuery",
    "Laravel",
    "WordPress",
    "Elementor",
    "Git",
    "GitHub",
    "React",
    "Node.js",
    "Express.js",
    "GitHub Pages",
    "Vercel",
    "Render",
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-list">
        {skills.map((skill) => (
          <span key={skill} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;