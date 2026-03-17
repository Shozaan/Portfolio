"use client";

interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

interface EducationProps {
  education: EducationItem[];
}

export default function Education({ education }: EducationProps) {
  return (
    <section id="education" className="snap-start bg-text-heading rounded-[3rem] border border-card-border bg-card-bg p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:scale-[1.01]" data-heading="EDUCATION">
      <div className="relative-content mb-8">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent-orange font-black">Education</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-black text-black tracking-tight">Academic Background</h2>
      </div>
      <div className="relative-content space-y-4">
        {education.map((edu) => (
          <div key={`${edu.degree}-${edu.school}`} className="rounded-3xl border border-black/5 bg-white p-6 md:p-8 hover:shadow-lg transition-all duration-300">
            <p className="font-bold text-xl text-black tracking-wide">{edu.degree}</p>
            <p className="text-slate-500 mt-2 text-sm font-medium">{edu.school}</p>
            <p className="inline-block mt-4 text-[10px] uppercase tracking-widest font-black bg-accent-orange/10 text-accent-orange px-3 py-1.5 rounded-full">{edu.period}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
