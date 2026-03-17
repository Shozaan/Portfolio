"use client";

interface Project {
  name: string;
  description: string;
  technologies: string[];
}

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="snap-start bg-text-heading rounded-[3rem] border border-card-border bg-card-bg p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:scale-[1.01]" data-heading="PROJECTS">
      <div className="relative-content mb-4">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent-orange font-black">Projects</p>
        <h2 className="mt-1 text-3xl md:text-4xl font-black text-black tracking-tight">Selected Projects</h2>
      </div>
      <div className="relative-content grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.name} className="flex flex-col rounded-3xl border border-black/5 bg-white p-4 md:p-5 hover:shadow-lg transition-all duration-300 group">
            <div className="mb-2 flex-grow">
              <p className="text-lg font-bold text-black mb-1 group-hover:text-accent-orange transition-colors duration-300">{project.name}</p>
              <p className="text-slate-500 font-medium text-xs leading-relaxed">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5">
              {project.technologies.slice(0, 3).map((tech) => (
                <span key={tech} className="text-[9px] uppercase tracking-wider font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
