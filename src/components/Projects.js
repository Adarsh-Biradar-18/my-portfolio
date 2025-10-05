const projects = [
  { title: "Banking App", github: "https://github.com/adarsh/banking-app", demo: "#" },
  { title: "Student Management", github: "https://github.com/adarsh/student-management", demo: "#" },
];

function Projects() {
  return (
    <section id="projects" style={{ padding: "50px", textAlign: "center" }}>
      <h2>Projects</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {projects.map((project, index) => (
          <div key={index} style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
            <h3>{project.title}</h3>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a> |{" "}
            <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
