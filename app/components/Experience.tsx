"use client";

interface Company {
  company: string;
  role: string;
  location: string;
  period: string;
  responsibilities: string[];
}

interface ExperienceProps {
  companies: Company[];
}

export default function Experience({ companies }: ExperienceProps) {
  return (
    <section id="experience" className="snap-start bg-text-heading rounded-[3rem] border border-card-border bg-card-bg p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:scale-[1.01]" data-heading="EXPERIENCE">
      <div className="relative-content mb-8">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent-orange font-black">Experience</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-black text-black tracking-tight">Professional Experience</h2>
      </div>
      <div className="relative-content space-y-4">
        {companies.map((company) => (
          <article key={company.company} className="rounded-3xl border border-black/5 bg-white p-6 md:p-8 hover:shadow-lg transition-all duration-300 group">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
              <div>
                <p className="text-xl font-bold text-black group-hover:text-accent-orange transition-colors duration-300">{company.role}</p>
                <p className="text-sm text-slate-500 mt-1 font-medium">{company.company} <span className="text-slate-300">•</span> {company.location}</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-accent-orange font-bold bg-accent-orange/10 px-3 py-1.5 rounded-full">{company.period}</span>
            </div>
            <ul className="space-y-2.5 text-slate-600 text-sm font-medium">
              {company.responsibilities.map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="text-accent-orange mt-0.5 text-xs">◆</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
