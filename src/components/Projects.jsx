import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Project One",
      description: "A responsive web application built with React and modern CSS.",
      technologies: ["React", "CSS3", "JavaScript"]
    },
    {
      id: 2,
      title: "Project Two",
      description: "An interactive dashboard with data visualization features.",
      technologies: ["React", "D3.js", "API Integration"]
    },
    {
      id: 3,
      title: "Project Three",
      description: "A full-stack application with user authentication.",
      technologies: ["React", "Node.js", "MongoDB"]
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="technologies">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
