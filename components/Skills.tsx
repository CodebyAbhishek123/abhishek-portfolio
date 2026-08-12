"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { Layout, Server, Database, BrainCircuit, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="h-5 w-5 text-accent" />,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Architecture",
    icon: <Server className="h-5 w-5 text-accent" />,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Authentication"],
  },
  {
    title: "Databases",
    icon: <Database className="h-5 w-5 text-accent" />,
    skills: ["MongoDB", "MongoDB Atlas", "MySQL"],
  },
  {
    title: "Data & AI Exploration",
    icon: <BrainCircuit className="h-5 w-5 text-accent" />,
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI", "AI/ML", "Generative AI"],
  },
  {
    title: "Tools & Environment",
    icon: <Wrench className="h-5 w-5 text-accent" />,
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 bg-[#030303] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full flex flex-col space-y-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center space-x-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
              Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            My Tech Stack
          </h2>
          <p className="text-zinc-500 font-light max-w-xl text-base sm:text-lg">
            A comprehensive list of libraries, frameworks, languages, and tools I use to build scalable products.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl flex flex-col h-full hover:border-accent/20 transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/5">
                <div className="p-2.5 rounded-lg bg-accent/5 border border-accent/15 group-hover:bg-accent/10 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-white group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-default px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-zinc-300 hover:text-white hover:border-accent/30 hover:bg-accent/5 font-mono text-xs transition-all duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
