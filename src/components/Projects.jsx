import ProjectCard from "../ProjectCard";

const projects = [
  {
    title: "Bikeleague Website",
    description:
      "Worked on the Bikeleague website during my internship at Square Bracket Innovation LLP, using WordPress as a content management system to add and manage website content.",
      link: "https://www.bikeleague.in/",
  },
  {
    title: "Happiness Weddings Website",
    description:
      "Worked on the Happiness Weddings website during my internship at Square Bracket Innovation LLP, building and updating pages with Elementor.",
  },
  {
    title: "RouteX Travel Website",
    description:
      "A travel and migration website built with HTML, CSS, and Bootstrap, deployed live on GitHub Pages.",
    link: "https://sinujaffer1991-a11y.github.io/routex-website/",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "My own portfolio built with React, with an Express backend for the contact form, deployed on Vercel and Render.",
    link: "https://sinu-portfolio-gamma.vercel.app/",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;