"use client";

interface ContactProps {
  email: string;
}

export default function Contact({ email }: ContactProps) {
  return (
    <section id="contact" className="snap-start relative rounded-[3rem] border border-card-border bg-black p-10 md:p-14 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.01]">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/15 to-transparent pointer-events-none"></div>
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent-orange font-bold">Get in touch</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Let&apos;s Work <br className="hidden md:block" />Together</h2>
          <p className="text-slate-400 max-w-sm text-sm leading-relaxed">Interested in collaborating? Reach out and let&apos;s create something amazing.</p>
        </div>
        <a href={`mailto:${email}`} className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-accent-orange px-8 py-5 text-sm font-black text-black uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(255,87,34,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]">
          Get in touch
        </a>
      </div>
    </section>
  );
}
