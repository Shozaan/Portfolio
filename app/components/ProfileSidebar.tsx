"use client";

interface ProfileSidebarProps {
  profile: {
    title: string;
    name: string;
    summary: string;
    location: string;
    contact: {
      email: string;
      linkedin: string;
    };
  };
}

export default function ProfileSidebar({ profile }: ProfileSidebarProps) {
  return (
    <aside className="rounded-[2.5rem] bg-white p-6 md:p-10 text-black shadow-2xl border border-white/20 hide-scrollbar flex flex-col h-full">
      {/* Profile Avatar Circle */}
      <div className="mb-6 flex justify-center">
        <div className="flex h-32 w-32 md:h-36 md:w-36 items-center justify-center rounded-[1.5rem] bg-accent-orange text-white overflow-hidden shadow-lg transform transition-transform hover:scale-105 duration-300">
          <span className="text-5xl md:text-6xl font-black">
            {profile.name.charAt(0)}
          </span>
        </div>
      </div>

      {/* Name and Title */}
      <div className="mb-5 text-center">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-2">
          {profile.name}
        </h1>
        <p className="inline-block rounded-full bg-black/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 border border-black/10">
          {profile.title}
        </p>
      </div>

      {/* Summary */}
      <p className="mb-6 text-center text-sm leading-relaxed text-slate-600 font-medium px-2">
        {profile.summary}
      </p>

      {/* Social Icons (Simplified Bento Header Style) */}
      <div className="mb-6 flex justify-center gap-4">
        <a
          href={profile.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 hover:border-accent-orange/50 hover:bg-accent-orange/10 transition text-black hover:text-accent-orange group"
        >
          <span className="text-lg inline-block group-hover:scale-110 transition-transform">
            💼
          </span>
        </a>
        <a
          href={`mailto:${profile.contact.email}`}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 hover:border-accent-orange/50 hover:bg-accent-orange/10 transition text-black hover:text-accent-orange group"
        >
          <span className="text-lg inline-block group-hover:scale-110 transition-transform">
            ✉️
          </span>
        </a>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 hover:border-accent-orange/50 hover:bg-accent-orange/10 transition text-black hover:text-accent-orange cursor-pointer group">
          <span className="text-lg inline-block group-hover:scale-110 transition-transform">
            📍
          </span>
        </div>
      </div>

      <div className="mt-auto"></div>

      <a
        href="#contact"
        className="block w-full rounded-2xl bg-black py-4 text-center text-xs font-black text-white uppercase tracking-[0.2em] hover:bg-accent-orange transition-colors duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(255,87,34,0.4)]"
      >
        Let&apos;s Connect
      </a>
    </aside>
  );
}
