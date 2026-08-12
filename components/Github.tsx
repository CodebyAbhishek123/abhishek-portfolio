"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Users, BookOpen, Star, GitFork, ArrowUpRight } from "lucide-react";

interface GithubUserData {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string;
  public_repos: number;
  followers: number;
  following: number;
}

const fallbackUserData: GithubUserData = {
  login: "CodebyAbhishek123",
  avatar_url: "https://avatars.githubusercontent.com/u/121857904?v=4", // Default avatar fallback
  html_url: "https://github.com/CodebyAbhishek123",
  name: "Abhishek Kumar",
  public_repos: 18,
  followers: 5,
  following: 8,
};

interface Repo {
  name: string;
  desc: string;
  lang: string;
  stars: number;
  forks: number;
  url: string;
}

const featuredRepos: Repo[] = [
  {
    name: "GYM-PRO",
    desc: "A full-stack MERN gym management platform for log tracking, workout, and diet schedules.",
    lang: "JavaScript",
    stars: 3,
    forks: 1,
    url: "https://github.com/CodebyAbhishek123",
  },
  {
    name: "AgriSense",
    desc: "AI-driven cattle health analytics and livestock monitoring system for SIH Hackathon.",
    lang: "Python",
    stars: 4,
    forks: 2,
    url: "https://github.com/CodebyAbhishek123",
  },
  {
    name: "Innowati",
    desc: "Eco-friendly technological infrastructure project landing page and demo hub.",
    lang: "JavaScript",
    stars: 2,
    forks: 0,
    url: "https://github.com/CodebyAbhishek123",
  },
  {
    name: "Hospital-Patient-Analysis",
    desc: "Data cleaning, exploratory data analysis, and Power BI patient index visualization.",
    lang: "Jupyter Notebook",
    stars: 2,
    forks: 1,
    url: "https://github.com/CodebyAbhishek123",
  },
];

// Generate mock contribution grid data (24 weeks * 7 days)
const generateGridData = () => {
  const data = [];
  const levels = [0, 0, 0, 1, 1, 1, 2, 2, 3, 4, 1, 2, 0, 0, 3, 2, 1, 0, 0, 0];
  for (let i = 0; i < 24 * 7; i++) {
    const levelIndex = Math.floor(Math.random() * levels.length);
    data.push({
      level: levels[levelIndex],
      commits: levels[levelIndex] === 0 ? 0 : levels[levelIndex] * 2 + Math.floor(Math.random() * 2),
    });
  }
  return data;
};

export default function GithubSection() {
  const [userData, setUserData] = useState<GithubUserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [gridData, setGridData] = useState<{ level: number; commits: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  useEffect(() => {
    // Generate simulated contributions
    setGridData(generateGridData());

    // Fetch user details from GitHub
    fetch("https://api.github.com/users/CodebyAbhishek123")
      .then((res) => {
        if (!res.ok) throw new Error("Rate limit or request issue");
        return res.json();
      })
      .then((data) => {
        setUserData({
          login: data.login,
          avatar_url: data.avatar_url,
          html_url: data.html_url,
          name: data.name || "Abhishek Kumar",
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
        });
        setLoading(false);
      })
      .catch(() => {
        // Fallback gracefully on rate limit or network error
        setUserData(fallbackUserData);
        setLoading(false);
      });
  }, []);

  // Map levels to tailwind classes
  const getLevelClass = (level: number) => {
    switch (level) {
      case 0:
        return "bg-zinc-900";
      case 1:
        return "bg-cyan-950/40 border border-cyan-500/10";
      case 2:
        return "bg-cyan-900/60 border border-cyan-500/20";
      case 3:
        return "bg-cyan-700/80";
      case 4:
        return "bg-accent shadow-[0_0_8px_rgba(0,242,254,0.4)]";
      default:
        return "bg-zinc-900";
    }
  };

  return (
    <section
      id="github"
      ref={containerRef}
      className="relative min-h-screen w-full py-24 px-6 bg-[#030303] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center space-x-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
              Open Source
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
            GitHub Activity
          </h2>
          <p className="text-zinc-500 font-light max-w-xl text-base sm:text-lg">
            My development frequency, commits, and open-source contributions hosted on GitHub.
          </p>
        </div>

        {/* Dynamic User Profile Info Card */}
        {loading ? (
          <div className="w-full h-32 glass rounded-2xl flex items-center justify-center">
            <div className="h-6 w-6 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          </div>
        ) : (
          userData && (
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="w-full glass p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 hover:border-accent/10 transition-all"
            >
              <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                {/* Avatar */}
                <div className="relative h-20 w-20 rounded-full border-2 border-accent/20 overflow-hidden shadow-lg shadow-accent/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={userData.avatar_url}
                    alt={userData.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    {userData.name}
                  </h3>
                  <p className="text-zinc-500 font-mono text-sm mt-0.5">
                    @{userData.login}
                  </p>
                  <p className="text-zinc-400 font-light text-sm mt-2 max-w-md">
                    Full Stack Developer. Building digital products and data analytics projects.
                  </p>
                </div>
              </div>

              {/* Stats Overview */}
              <div className="flex items-center gap-6 md:gap-10 border-t md:border-t-0 border-white/5 pt-6 md:pt-0 w-full md:w-auto justify-around">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1.5 text-zinc-400 mb-1">
                    <BookOpen className="h-4 w-4 text-accent" />
                    <span className="text-xs font-mono">Repositories</span>
                  </div>
                  <span className="text-2xl font-bold font-display text-white">
                    {userData.public_repos}
                  </span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1.5 text-zinc-400 mb-1">
                    <Users className="h-4 w-4 text-accent" />
                    <span className="text-xs font-mono">Followers</span>
                  </div>
                  <span className="text-2xl font-bold font-display text-white">
                    {userData.followers}
                  </span>
                </div>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={userData.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-white/5 border border-white/10 hover:border-accent hover:bg-accent/5 px-5 py-3 rounded-full text-sm font-semibold text-zinc-200 hover:text-white transition-all cursor-pointer"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </div>
            </motion.div>
          )
        )}

        {/* Contribution Graph simulation */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full glass p-6 rounded-2xl flex flex-col space-y-4 hover:border-accent/10 transition-all"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h4 className="text-sm font-mono text-zinc-400">Recent Contribution Matrix</h4>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <span>Less</span>
              <div className="h-2.5 w-2.5 rounded-sm bg-zinc-900" />
              <div className="h-2.5 w-2.5 rounded-sm bg-cyan-950/40" />
              <div className="h-2.5 w-2.5 rounded-sm bg-cyan-900/60" />
              <div className="h-2.5 w-2.5 rounded-sm bg-cyan-700/80" />
              <div className="h-2.5 w-2.5 rounded-sm bg-accent" />
              <span>More</span>
            </div>
          </div>

          {/* Heatmap Grid Wrapper */}
          <div className="w-full overflow-x-auto no-scrollbar pt-2">
            <div className="grid grid-flow-col grid-rows-7 gap-[3px] min-w-[500px]">
              {gridData.map((day, idx) => (
                <div
                  key={idx}
                  title={`${day.commits} commits`}
                  className={`h-[10px] w-[10px] rounded-[1px] transition-all hover:scale-125 cursor-help ${getLevelClass(
                    day.level
                  )}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured Repositories Grid */}
        <div className="space-y-6 pt-4">
          <h4 className="text-lg font-display font-semibold text-white">
            Featured Repositories
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredRepos.map((repo, idx) => (
              <motion.a
                key={repo.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -5 }}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-6 rounded-2xl flex flex-col justify-between hover:border-accent/25 transition-all duration-300 group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-white">
                      <Github className="h-5 w-5 text-accent" />
                      <span className="font-display font-bold text-base group-hover:text-accent transition-colors">
                        {repo.name}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-zinc-500 font-light text-xs mt-3 leading-relaxed">
                    {repo.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-6 mt-6 pt-4 border-t border-white/5 text-xs text-zinc-400 font-mono">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span>{repo.lang}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3.5 w-3.5 text-zinc-500" />
                    <span>{repo.stars}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <GitFork className="h-3.5 w-3.5 text-zinc-500" />
                    <span>{repo.forks}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
