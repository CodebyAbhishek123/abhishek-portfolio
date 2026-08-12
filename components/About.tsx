"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, BarChart3, Brain } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

function Counter({ value, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    
    // Respect reduced motion setting
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    let start = 0;
    const end = value;
    const duration = 1500; // ms
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    const increment = end / totalFrames;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      start += increment;
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display font-bold text-3xl md:text-4xl text-white">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const stats = [
    {
      icon: <Code2 className="h-6 w-6 text-accent" />,
      title: "MERN Stack",
      value: 6,
      suffix: "+ Projects",
      desc: "React, Node, Express, MongoDB",
    },
    {
      icon: <Server className="h-6 w-6 text-accent" />,
      title: "Backend Dev",
      value: 100,
      suffix: "% REST",
      desc: "Robust APIs, JWT & Database schemas",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-accent" />,
      title: "Data Analytics",
      value: 5,
      suffix: "+ Datasets",
      desc: "Pandas, NumPy, Matplotlib & Power BI",
    },
    {
      icon: <Brain className="h-6 w-6 text-accent" />,
      title: "AI Exploration",
      value: 1,
      suffix: " SIH Finalist",
      desc: "AI-driven livestock farming backend",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 bg-[#050505] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Premium Profile Picture Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="relative group w-full max-w-[340px] lg:max-w-[380px] aspect-square">
            {/* Background cyan glow rings */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent to-transparent opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
            <div className="absolute -inset-1 rounded-[26px] bg-gradient-to-tr from-accent to-zinc-800 opacity-15 blur-md group-hover:opacity-35 transition-opacity duration-500" />

            {/* Glass main frame */}
            <div className="absolute inset-0 rounded-3xl border border-white/10 bg-[#070708]/80 backdrop-blur-md overflow-hidden p-3 shadow-2xl group-hover:border-accent/30 transition-all duration-300">
              <div className="h-full w-full rounded-2xl overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpeg"
                  alt="Abhishek Kumar Profile"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Text Content & Stats Cards */}
        <div className="lg:col-span-7 flex flex-col space-y-8">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col space-y-6"
          >
            <div className="flex items-center space-x-2">
              <span className="h-1 w-8 bg-accent rounded-full" />
              <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
                Get To Know Me
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
              About Me
            </h2>

            <div className="space-y-4 text-zinc-400 font-light leading-relaxed text-base sm:text-lg">
              <p>
                I am a Computer Engineering student at Gujarat Technological University and a developer focused on building modern, scalable web applications. I have strong experience with the MERN stack and backend development, while also exploring Data Analytics, AI/ML, and Generative AI.
              </p>
              <p>
                I enjoy solving real-world problems through technology, turning ideas into robust, practical products using modern web technologies. I am committed to writing clean, maintainable code and learning advanced architecture patterns to create impactful software.
              </p>
            </div>
          </motion.div>

          {/* Grid of stats cards below the text */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="glass p-6 rounded-2xl flex flex-col justify-between space-y-6 hover:border-accent/20 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors duration-300">
                    {stat.icon}
                  </div>
                  <div className="flex items-baseline space-x-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold font-display text-lg mb-1 group-hover:text-accent transition-colors">
                    {stat.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
