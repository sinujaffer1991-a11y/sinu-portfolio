import ProjectCard from "../ProjectCard";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Happiness Weddings Website",
      description:
        "A website I worked on during my internship at Square Bracket Innovation LLP.",
    },
    {
      id: 2,
      title: "Bikeleague Website",
      description:
        "A website I worked on during my internship at Square Bracket Innovation LLP.",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;