"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative w-full bg-[#030303] border-t border-white/5 py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Branding & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <span className="text-lg font-display font-extrabold tracking-widest text-white">
            ABHISHEK KUMAR
          </span>
          <span className="text-zinc-500 font-mono text-xs tracking-wider">
            &ldquo;Building. Learning. Creating.&rdquo;
          </span>
        </div>

        {/* Center Section: Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono text-zinc-400 hover:text-accent transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Section: Socials & Back To Top */}
        <div className="flex items-center space-x-6">
          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/CodebyAbhishek123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-kumar-63b97b315"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="mailto:abhishekkumar04158@gmail.com"
              className="text-zinc-500 hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>

          <span className="text-zinc-800">|</span>

          {/* Back to top button */}
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleScrollToTop}
            className="p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-accent text-zinc-400 hover:text-accent cursor-pointer transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>

      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-600">
        <span>&copy; 2026 Abhishek Kumar. All rights reserved.</span>
        <span>Crafted using Next.js, Tailwind v4 & GSAP</span>
      </div>
    </footer>
  );
}
