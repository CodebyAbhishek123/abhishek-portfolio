"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TimelineItem {
  type: "work" | "education";
  title: string;
  subtitle: string;
  date: string;
  desc: string;
  icon: React.ReactNode;
}

const timelineData: TimelineItem[] = [
  {
    type: "work",
    title: "Intern",
    subtitle: "Alkem Laboratories",
    date: "2026",
    desc: "Industry internship experience with exposure to professional workflows, technical problem solving, collaboration and real-world development practices.",
    icon: <Briefcase className="h-5 w-5 text-accent" />,
  },
  {
    type: "education",
    title: "BE Computer Engineering",
    subtitle: "Gujarat Technological University",
    date: "2023 - 2027",
    desc: "Focused on core computer science subjects, including software engineering, data structures, algorithms, databases, data analytics, and artificial intelligence, laying a strong foundation for software development.",
    icon: <GraduationCap className="h-5 w-5 text-accent" />,
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Check system preferences for reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Animate vertical line draw down
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );

      // Animate timeline nodes/cards reveal
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;

        const isEven = idx % 2 === 0;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: isEven ? -40 : 40
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen w-full py-24 px-6 bg-[#050505] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-16 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col space-y-3 items-center text-center">
          <div className="flex items-center space-x-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
              Journey
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            Experience & Education
          </h2>
          <p className="text-zinc-500 font-light max-w-xl text-base sm:text-lg">
            A chronological timeline of my professional growth, internship exposure, and academic foundation.
          </p>
        </div>

        {/* Timeline Area */}
        <div className="relative mt-8 md:mt-16">
          {/* Vertical Center Line */}
          <div className="absolute left-[29px] md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-800 -translate-x-[1px]" />

          {/* GSAP Growing Line Overlay */}
          <div
            ref={lineRef}
            className="absolute left-[29px] md:left-1/2 top-0 bottom-0 w-[2px] bg-accent -translate-x-[1px] origin-top hidden md:block"
          />

          <div className="space-y-12 md:space-y-16 relative">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.title + item.subtitle}
                  className="flex flex-col md:flex-row items-start md:items-center relative"
                >
                  {/* Timeline Badge Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-[12px] md:-translate-x-1/2 z-10">
                    <div className="h-[24px] w-[24px] rounded-full bg-black border-2 border-accent flex items-center justify-center shadow-[0_0_15px_rgba(0,242,254,0.3)]">
                      <div className="h-2 w-2 rounded-full bg-accent animate-ping" />
                    </div>
                  </div>

                  {/* Left Side (Empty on Desktop for Odd, Content for Even) */}
                  <div className={`w-full md:w-1/2 pr-0 md:pr-12 pl-14 md:pl-0 flex ${isEven ? "justify-end text-left md:text-right" : "hidden md:flex justify-end"
                    }`}>
                    {isEven && (
                      <div
                        ref={(el) => { cardsRef.current[idx] = el; }}
                        className="glass p-6 rounded-2xl max-w-lg w-full hover:border-accent/20 transition-all duration-300 group"
                      >
                        <div className="flex items-center space-x-3 md:justify-end mb-4">
                          <span className="text-xs font-mono text-accent bg-accent/10 px-2.5 py-1 rounded-full font-semibold">
                            {item.date}
                          </span>
                          <span className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                            {item.icon}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <h4 className="text-sm font-medium text-zinc-400 mt-1">
                          {item.subtitle}
                        </h4>
                        <p className="text-zinc-500 font-light text-sm leading-relaxed mt-4">
                          {item.desc}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Side (Content for Odd, Empty on Desktop for Even) */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-12 flex ${!isEven ? "justify-start text-left" : "flex md:hidden justify-start text-left"
                    }`}>
                    {(!isEven || true) && (
                      <div
                        ref={(el) => { if (!isEven) cardsRef.current[idx] = el; }}
                        className={`glass p-6 rounded-2xl max-w-lg w-full hover:border-accent/20 transition-all duration-300 group ${isEven ? "md:hidden" : ""
                          }`}
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <span className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                            {item.icon}
                          </span>
                          <span className="text-xs font-mono text-accent bg-accent/10 px-2.5 py-1 rounded-full font-semibold">
                            {item.date}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <h4 className="text-sm font-medium text-zinc-400 mt-1">
                          {item.subtitle}
                        </h4>
                        <p className="text-zinc-500 font-light text-sm leading-relaxed mt-4">
                          {item.desc}
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
