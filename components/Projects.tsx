"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, ExternalLink, Activity, Terminal, Music, HeartPulse, ShieldAlert, Zap } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo?: string;
  badge?: string;
  mockup: React.ReactNode;
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Header fade-in
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Grid items staggered fade-in
      if (gridRef.current) {
        const cards = gridRef.current.children;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const projects: Project[] = [
    {
      title: "GYM-PRO",
      desc: "A full-stack gym management platform designed to manage workout plans, exercises, diet plans, workout logs, attendance and membership-related functionality.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST APIs"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://github.com/CodebyAbhishek123", // Placeholder link
      badge: "Full Stack MERN",
      mockup: (
        <div className="absolute inset-0 bg-[#070708] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">GYM-PRO DASHBOARD</span>
            <Activity className="h-4.5 w-4.5 text-accent animate-pulse" />
          </div>
          <div className="space-y-2 my-auto">
            <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
              <span className="text-[11px] text-zinc-300">Workout Plan A</span>
              <span className="text-[10px] font-mono text-accent font-semibold">Active</span>
            </div>
            <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
              <span className="text-[11px] text-zinc-300">Diet Goal (Kcal)</span>
              <span className="text-[10px] font-mono text-zinc-400">2,400 / 2,800</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Client: GT-0922</span>
            <span>Uptime: 99.9%</span>
          </div>
        </div>
      ),
    },
    {
      title: "AgriSense",
      desc: "An AI-powered livestock farming platform developed as part of Smart India Hackathon to monitor and analyze cattle health metrics and alert farmers.",
      tech: ["React.js", "Node.js", "AI/ML", "MongoDB", "Python", "REST APIs"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://github.com/CodebyAbhishek123",
      badge: "SIH Grand Finalist 🏆",
      mockup: (
        <div className="absolute inset-0 bg-[#080809] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">AGRISENSE MONITOR</span>
            <ShieldAlert className="h-4.5 w-4.5 text-red-500 animate-pulse" />
          </div>
          <div className="my-auto flex flex-col items-center">
            {/* SVG Mini Chart */}
            <svg viewBox="0 0 100 40" className="w-full h-12 overflow-visible">
              <path
                d="M0,20 Q15,5 30,30 T60,10 T90,25"
                fill="none"
                stroke="#00f2fe"
                strokeWidth="2"
                className="path-draw"
              />
              <circle cx="90" cy="25" r="3" fill="#00f2fe" />
            </svg>
            <span className="text-[10px] text-zinc-400 mt-2 font-mono">Cattle Node-402: Normal Temp</span>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Accuracy: 94.6%</span>
            <span>Alerts: Active</span>
          </div>
        </div>
      ),
    },
    {
      title: "Innowati",
      desc: "An innovative technology project presented at IIC Shark Tank at J.C. Bose University of Science and Technology YMCA.",
      tech: ["React.js", "CSS3", "Netlify", "UI Design"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://innowatigec.netlify.app/",
      badge: "Shark Tank Pitch 🚀",
      mockup: (
        <div className="absolute inset-0 bg-[#070709] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">INNOWATI PITCH</span>
            <Zap className="h-4 w-4 text-yellow-500" />
          </div>
          <div className="text-center my-auto">
            <h4 className="text-lg font-bold font-display text-white tracking-widest uppercase">
              INNOWATI
            </h4>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wide">
              Eco-Tech Infrastructure
            </p>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Presented @ YMCA</span>
            <span className="text-accent underline font-semibold">Live Site</span>
          </div>
        </div>
      ),
    },
    {
      title: "Hospital Patient Analysis",
      desc: "A data analytics project cleaning and exploring hospital patient data, generating KPIs and visualizing insights on dashboards.",
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://github.com/CodebyAbhishek123",
      badge: "Data Analytics",
      mockup: (
        <div className="absolute inset-0 bg-[#060607] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">PATIENT KPI INDEX</span>
            <HeartPulse className="h-4.5 w-4.5 text-cyan-400" />
          </div>
          <div className="my-auto grid grid-cols-3 gap-1">
            <div className="bg-white/5 p-1 rounded text-center border border-white/5">
              <div className="text-[12px] font-bold text-white font-mono">1.2k</div>
              <div className="text-[7px] text-zinc-500">Admissions</div>
            </div>
            <div className="bg-white/5 p-1 rounded text-center border border-white/5">
              <div className="text-[12px] font-bold text-white font-mono">4.2d</div>
              <div className="text-[7px] text-zinc-500">Avg Stay</div>
            </div>
            <div className="bg-white/5 p-1 rounded text-center border border-white/5">
              <div className="text-[12px] font-bold text-accent font-mono">82%</div>
              <div className="text-[7px] text-zinc-500">Capacity</div>
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Tool: Power BI</span>
            <span>Data: Cleaned</span>
          </div>
        </div>
      ),
    },
    {
      title: "Collaborative Code Editor",
      desc: "A real-time collaborative code editor built using modern web technologies to support multi-user programming sessions.",
      tech: ["React.js", "Monaco Editor", "Yjs", "Socket.IO"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://github.com/CodebyAbhishek123",
      badge: "Real-Time Dev",
      mockup: (
        <div className="absolute inset-0 bg-[#070708] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">COLLAB_EDITOR.JS</span>
            <Terminal className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="my-auto font-mono text-[9px] text-zinc-400 space-y-1">
            <div>
              <span className="text-pink-500">const</span> yDoc ={" "}
              <span className="text-yellow-400">new</span>{" "}
              <span className="text-cyan-400">Y.Doc</span>();
            </div>
            <div>
              <span className="text-pink-500">const</span> provider ={" "}
              <span className="text-yellow-400">new</span>{" "}
              <span className="text-green-400">WebsocketProvider</span>(...);
            </div>
            <div className="bg-accent/10 border-l-2 border-accent pl-1 text-accent animate-pulse">
              <span>// Cursor: Abhishek is editing</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Peers: 3 Active</span>
            <span>Sync: Connected</span>
          </div>
        </div>
      ),
    },
    {
      title: "Spotify Clone",
      desc: "A Spotify-inspired web application built to demonstrate modern frontend styling, responsive structures, and media controls.",
      tech: ["HTML5", "CSS3", "JavaScript", "React.js"],
      github: "https://github.com/CodebyAbhishek123",
      demo: "https://github.com/CodebyAbhishek123",
      badge: "Frontend UI",
      mockup: (
        <div className="absolute inset-0 bg-[#09090b] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-zinc-400">SPOTIFY CLONE</span>
            <Music className="h-4.5 w-4.5 text-green-500" />
          </div>
          <div className="my-auto flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-white/5 shadow-lg">
              <Music className="h-5 w-5 text-accent" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="h-2 w-20 bg-white/10 rounded" />
              <div className="h-1.5 w-12 bg-white/5 rounded" />
              <div className="w-full bg-white/10 h-[2px] mt-2 rounded">
                <div className="bg-accent w-[60%] h-full rounded" />
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500">
            <span>Audio: WebAudio</span>
            <span>Mode: Dark</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen w-full py-24 px-6 bg-[#030303] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-16 relative z-10">
        
        {/* Section Heading */}
        <div ref={headerRef} className="flex flex-col space-y-3">
          <div className="flex items-center space-x-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
              My Work
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            Featured Projects
          </h2>
          <p className="text-zinc-500 font-light max-w-xl text-base sm:text-lg">
            A handpicked selection of projects, ranging from full-stack web applications to AI-powered research and data models.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass rounded-2xl flex flex-col h-full overflow-hidden border border-white/5 hover:border-accent/20 hover:shadow-[0_0_30px_rgba(0,242,254,0.02)] transition-all duration-300 group"
            >
              {/* Image / Mockup Area */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-zinc-950 flex items-center justify-center">
                <div className="absolute inset-0 z-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-full h-full relative z-10 transition-transform duration-500 group-hover:scale-105">
                  {project.mockup}
                </div>
                {/* Badge Overlay */}
                {project.badge && (
                  <span className="absolute top-3 right-3 z-20 text-[10px] font-mono font-semibold bg-black/80 text-white border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Text / Info Area */}
              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="flex-1 space-y-2">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-500 font-light text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono text-zinc-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </motion.a>
                  
                  {project.demo && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-xs text-accent hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
