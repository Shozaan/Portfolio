"use client";

interface SkillsProps {
  skills: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    tools: string[];
  };
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="snap-start bg-text-heading rounded-[3rem] border border-card-border bg-card-bg p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:scale-[1.01]" data-heading="SKILLS">
      <div className="relative-content mb-8">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent-orange font-black">Skills</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-black text-black tracking-tight">Technical Expertise</h2>
      </div>
      <div className="relative-content grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-black/5 bg-white p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-shadow">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-4">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {skills.languages.map((lang) => <span key={lang} className="text-sm bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 font-bold">{lang}</span>)}
          </div>
        </div>
        <div className="rounded-3xl border border-black/5 bg-white p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-shadow">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-4">Frameworks</h3>
          <div className="flex flex-wrap gap-2">
            {skills.frameworks.map((fw) => <span key={fw} className="text-sm bg-accent-orange/10 text-accent-orange px-3 py-1.5 rounded-lg border border-accent-orange/20 font-black tracking-wide">{fw}</span>)}
          </div>
        </div>
        <div className="rounded-3xl border border-black/5 bg-black p-6 md:p-8 sm:col-span-2 md:col-span-1 flex flex-col justify-between shadow-lg">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-accent-orange font-bold mb-4">Databases</h3>
          <div className="flex flex-wrap gap-2">
            {skills.databases.map((db) => <span key={db} className="text-sm bg-white/10 text-white px-3 py-1.5 rounded-lg border border-white/20 font-bold">{db}</span>)}
          </div>
        </div>
        <div className="rounded-3xl border border-black/5 bg-white p-6 md:p-8 sm:col-span-2 md:col-span-1 flex flex-col justify-between hover:shadow-md transition-shadow">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-4">Tools</h3>
          <div className="flex flex-wrap gap-2">
            {skills.tools.map((tool) => <span key={tool} className="text-sm bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 font-bold">{tool}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
