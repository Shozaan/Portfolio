"use client";

import { User, Briefcase, FolderGit2, Hammer, GraduationCap, Send } from "lucide-react";

interface NavbarProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
  isScrolling: boolean;
}

export default function Navbar({ activeIndex, onNavigate, isScrolling }: NavbarProps) {
  const navItems = [
    { icon: User, label: "Profile" },
    { icon: Briefcase, label: "Experience" },
    { icon: FolderGit2, label: "Projects" },
    { icon: Hammer, label: "Skills" },
    { icon: GraduationCap, label: "Education" },
    { icon: Send, label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-6 flex justify-between items-center pointer-events-none">
      {/* Logo */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center text-white font-bold">
          S
        </div>
        <span className="text-white font-bold tracking-tight">PORTFOLIO</span>
      </div>

      {/* Navigation Pill */}
      <div className="absolute left-1/2 -translate-x-1/2 p-1 flex items-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-2xl pointer-events-auto transition-all duration-500">
        <div className="flex items-center gap-1">
          {navItems.map((item, i) => {
            const Icon = item.icon;
            const isActive = activeIndex === i;
            
            return (
              <button
                key={item.label}
                onClick={() => !isScrolling && onNavigate(i)}
                className={`p-2.5 rounded-full transition-all duration-300 group relative ${
                  isActive 
                    ? "bg-accent-orange text-white shadow-lg shadow-orange-500/30" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
                aria-label={`Go to ${item.label}`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                
                {/* Tooltip on hover */}
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-4 px-3 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 shadow-xl">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  );
}
