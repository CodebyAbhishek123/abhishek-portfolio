"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Rocket, Award, Space as SpaceIcon } from "lucide-react";

interface Achievement {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  points: string[];
  color: string;
}

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  const achievements: Achievement[] = [
    {
      title: "Smart India Hackathon Grand Finalist",
      subtitle: "National-Level Achievement",
      icon: <Trophy className="h-6 w-6" />,
      points: [
        "Selected as national grand finalist in India's prestigious hackathon.",
        "Pitched AgriSense: an AI-driven livestock health monitoring system.",
        "Contributed to AI/ML data models and robust backend REST integration.",
      ],
      color: "from-amber-500/20 to-transparent border-amber-500/30 text-amber-400",
    },
    {
      title: "IIC Shark Tank Pitch",
      subtitle: "Presented Innowati",
      icon: <Rocket className="h-6 w-6" />,
      points: [
        "Pitched tech solutions to potential panels at J.C. Bose University of Science and Technology YMCA.",
        "Demonstrated innovative infrastructure concept to judges.",
        "Developed and hosted the interactive web demo.",
      ],
      color: "from-rose-500/20 to-transparent border-rose-500/30 text-rose-400",
    },
    {
      title: "National Republic Day Event",
      subtitle: "Kartavya Path, New Delhi",
      icon: <Award className="h-6 w-6" />,
      points: [
        "Selected to represent college and region in New Delhi through National Service Scheme (NSS).",
        "Participated in prestigious national-level parade camp at Kartavya Path.",
        "Demonstrated leadership, social commitment, and discipline during the camp.",
      ],
      color: "from-blue-500/20 to-transparent border-blue-500/30 text-blue-400",
    },
    {
      title: "ISRO Sarabhai Space Exhibition",
      subtitle: "Technical Team Member",
      icon: <SpaceIcon className="h-6 w-6" />,
      points: [
        "Served as technical crew member at the ISRO exhibition.",
        "Guided visitors through ISRO launch vehicles, orbits, and satellite mechanisms.",
        "Explained moon, mars, and deep space exploration missions to delegates.",
      ],
      color: "from-cyan-500/20 to-transparent border-cyan-500/30 text-accent",
    },
  ];

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 bg-[#050505] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full flex flex-col space-y-16 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col space-y-3 items-center text-center">
          <div className="flex items-center space-x-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
              Milestones
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            Achievements
          </h2>
          <p className="text-zinc-500 font-light max-w-xl text-base sm:text-lg">
            Recognitions, national competitions, and leadership activities where I represented my technical skill and team spirit.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className={`relative glass p-8 rounded-2xl flex flex-col justify-between border bg-gradient-to-br ${ach.color} transition-all duration-300 group`}
            >
              {/* Card Top */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase font-semibold">
                    {ach.subtitle}
                  </span>
                  <h3 className="text-xl font-display font-bold text-white mt-1 group-hover:text-accent transition-colors duration-300">
                    {ach.title}
                  </h3>
                </div>
                <div className={`p-3 rounded-xl bg-white/5 border border-white/5 transition-colors duration-300`}>
                  {ach.icon}
                </div>
              </div>

              {/* Card Content Points */}
              <ul className="space-y-3 text-sm text-zinc-400 font-light leading-relaxed">
                {ach.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="text-accent mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
