"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import ProfileSidebar from "./components/ProfileSidebar";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import profile from "./data/profile.json";
import companies from "./data/company.json";
import educationData from "./data/education.json";
import skillsData from "./data/skill.json";
import projectsData from "./data/projects.json";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [direction, setDirection] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    console.log("Portfolio Home Mounted");
    setHasMounted(true);
    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      // Internal scrolling logic
      const activeContainer = document.querySelector(".section-content-container");
      if (activeContainer) {
        const isAtTop = activeContainer.scrollTop === 0;
        const isAtBottom = Math.abs(activeContainer.scrollHeight - activeContainer.clientHeight - activeContainer.scrollTop) < 2;

        if (e.deltaY > 0 && !isAtBottom) return;
        if (e.deltaY < 0 && !isAtTop) return;
      }

      if (isScrolling) return;
      if (Math.abs(e.deltaY) < 15) return;

      if (e.deltaY > 0) {
        if (index < 5) { // 6 sections total
          setIsScrolling(true);
          setDirection(1);
          setIndex((prev) => prev + 1);
          setTimeout(() => setIsScrolling(false), 600);
        }
      } else {
        if (index > 0) {
          setIsScrolling(true);
          setDirection(-1);
          setIndex((prev) => prev - 1);
          setTimeout(() => setIsScrolling(false), 600);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling) return;
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;

      if (Math.abs(diff) > 30) {
        if (diff > 0) {
          if (index < 5) {
            setIsScrolling(true);
            setDirection(1);
            setIndex((prev) => prev + 1);
            setTimeout(() => setIsScrolling(false), 600);
          }
        } else {
          if (index > 0) {
            setIsScrolling(true);
            setDirection(-1);
            setIndex((prev) => prev - 1);
            setTimeout(() => setIsScrolling(false), 600);
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling) return;
      if (e.key === "ArrowDown") {
        if (index < 5) {
          setIsScrolling(true);
          setDirection(1);
          setIndex((prev) => prev + 1);
          setTimeout(() => setIsScrolling(false), 600);
        }
      } else if (e.key === "ArrowUp") {
        if (index > 0) {
          setIsScrolling(true);
          setDirection(-1);
          setIndex((prev) => prev - 1);
          setTimeout(() => setIsScrolling(false), 600);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isScrolling, index]);

  const sections = [
    <ProfileSidebar key="profile" profile={profile} />,
    <Experience key="experience" companies={companies} />,
    <Projects key="projects" projects={projectsData} />,
    <Skills key="skills" skills={skillsData} />,
    <Education key="education" education={educationData} />,
    <Contact key="contact" email={profile.contact.email} />,
  ];

  const variants = {
    initial: (direction: number) => ({
      y: direction > 0 ? "100%" : direction < 0 ? "-100%" : 0,
      opacity: direction === 0 ? 1 : 0,
    }),
    animate: {
      y: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      y: direction > 0 ? "-100%" : direction < 0 ? "100%" : 0,
      opacity: 0,
    }),
  };

  // Skip rendering until mounted to avoid hydration mismatch
  if (!hasMounted) return <div className="h-screen w-screen bg-black flex items-center justify-center text-white text-xs">Loading Portfolio...</div>;

  return (
    <div className="h-screen w-screen overflow-hidden bg-black text-white relative font-sans">
      <Navbar 
        activeIndex={index} 
        isScrolling={isScrolling}
        onNavigate={(targetIndex) => {
          if (isScrolling || targetIndex === index) return;
          setIsScrolling(true);
          setDirection(targetIndex > index ? 1 : -1);
          setIndex(targetIndex);
          setTimeout(() => setIsScrolling(false), 600);
        }}
      />
      
      <main className="h-full w-full relative">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ 
              y: { type: "spring", stiffness: 450, damping: 35 }, 
              opacity: { duration: 0.25 }
            }}
            className="absolute inset-0 flex flex-col items-center justify-center pt-[60px] pb-6 px-4 md:px-8 -translate-y-4"
          >
            <div className="w-full max-w-[850px] max-h-[82vh] overflow-y-auto hide-scrollbar rounded-[3rem] scroll-smooth shadow-2xl section-content-container bg-slate-900/50">
              {sections[index]}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Indicator dots */}
        <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              onClick={() => {
                if (isScrolling || i === index) return;
                setIsScrolling(true);
                setDirection(i > index ? 1 : -1);
                setIndex(i);
                setTimeout(() => setIsScrolling(false), 600);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === index ? "bg-orange-500 h-6" : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to section ${i + 1}`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
