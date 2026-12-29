const projects = [
  { name: "Unilia Farm e-commerce web app", status: "Link coming soon", tech: ["PHP","CSS","HTML"],
    text: "Unilia Farm is a modern, responsive e-commerce web app designed to connect farmers and consumers directly. The platform enables users to browse, order, and purchase fresh farm products online, promoting transparency, efficiency, and sustainability in the agricultural supply chain." },
  { name: "Tax Tracking System", status: "In progress", tech: ["Supabase", "React"],
    text: "" },
  { name: "E-Commerce web app", status: "Link coming soon", tech: ["PHP","CSS","JAVASCRIPT","BOOTSTRAP"],
    text: "Full-stack e-commerce with modern UI, and customizable product inventory." },
  { name: "Real-Time Chat App", status: "In progress", tech: ["Socket.IO", "Express", "React", "Redis"],
    text: "Scalable chat platform supporting real-time messaging, presence, and group chat features." },
];

export const Projects = () => (
  <section id="projects" className="section">
    <h2 className="title">Projects</h2>
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <article key={project.name} className="module flex flex-col">
          <h3>{project.name}</h3>
          {project.text && <p className="mb-4">{project.text}</p>}
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tech.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
          <p className="mono text-sm mt-4">{project.status}</p>
        </article>
      ))}
    </div>
  </section>
);
