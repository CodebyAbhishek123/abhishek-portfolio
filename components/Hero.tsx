"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);



  // Mouse follow effect (updates CSS variables on container)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  useEffect(() => {
    // GSAP Text Reveal & Entrance timeline
    const ctx = gsap.context(() => {
      const words = titleRef.current?.querySelectorAll(".word");
      const ctaButtons = ctaRef.current?.children ? Array.from(ctaRef.current.children) : [];
      const socialIcons = socialsRef.current?.children ? Array.from(socialsRef.current.children) : [];
      const subtitle = subtitleRef.current;
      const desc = descRef.current;
      const avatar = avatarRef.current;

      // Respect reduced motion setting
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([avatar, subtitle, words, desc, ctaButtons, socialIcons], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Profile image entrance (smooth fade + scale)
      if (avatar) {
        tl.fromTo(
          avatar,
          { scale: 0.95, opacity: 0, y: 15 },
          { scale: 1, opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
        );
      }

      // Title/text entrance
      if (subtitle) {
        tl.fromTo(
          subtitle,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=1.0"
        );
      }

      if (words && words.length > 0) {
        tl.fromTo(
          words,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, stagger: 0.03 },
          "-=0.7"
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 0.8, duration: 0.8 },
          "-=0.7"
        );
      }

      if (ctaButtons.length > 0) {
        tl.fromTo(
          ctaButtons,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          "-=0.6"
        );
      }

      if (socialIcons.length > 0) {
        tl.fromTo(
          socialIcons,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          "-=0.5"
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text: string) => {
    return text.split(" ").map((word, idx) => (
      <span key={idx} className="inline-block overflow-hidden mr-[0.22em] pb-0.5">
        <span className="word inline-block origin-bottom-left">{word}</span>
      </span>
    ));
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen lg:h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303] px-6 py-24 md:py-20"
    >
      {/* Premium Cyber Grid */}
      <div className="grid-bg" />

      {/* Subtle Animated Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030303]/85 to-[#030303] pointer-events-none z-0" />
      <div className="absolute top-[10%] left-[20%] w-[450px] h-[450px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-[10%] right-[20%] w-[550px] h-[550px] rounded-full bg-[#00f2fe]/1 filter blur-[160px] pointer-events-none animate-pulse duration-[12s]" />

      {/* Mouse Glow Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen transition-opacity duration-300 hidden md:block"
        style={{
          background: "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 40%), rgba(0, 242, 254, 0.06), transparent 80%)"
        }}
      />

      {/* Hero content container */}
      <div ref={heroRef} className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 md:space-y-8 order-2 lg:order-1">
          {/* Intro */}
          <div ref={subtitleRef} className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-bold">
              HI, I&apos;M ABHISHEK KUMAR
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.08] max-w-xl"
          >
            {splitText("Building digital")}
            <br />
            {splitText("experiences")}
            <br />
            {splitText("that solve real")}
            <br />
            {splitText("problems.")}
          </h1>

          {/* Supporting copy */}
          <p
            ref={descRef}
            className="text-sm sm:text-base md:text-lg text-zinc-400 font-light leading-relaxed max-w-lg"
          >
            Full Stack Developer focused on MERN, backend development, data analytics and emerging AI technologies.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleScrollTo("projects")}
              className="group relative flex items-center justify-center space-x-2 bg-white text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 cursor-pointer overflow-hidden w-full sm:w-auto"
            >
              <span className="relative z-10 flex items-center gap-1.5 text-sm md:text-base">
                View My Work
                <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <div className="absolute inset-0 bg-accent/15 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleScrollTo("contact")}
              className="group flex items-center justify-center px-8 py-4 rounded-full border border-white/10 hover:border-accent bg-transparent hover:bg-accent/5 font-semibold text-zinc-200 hover:text-white text-sm md:text-base transition-all duration-300 cursor-pointer w-full sm:w-auto"
            >
              Let&apos;s Connect
            </motion.button>
          </div>

          {/* Social Icons */}
          <div ref={socialsRef} className="flex items-center space-x-5">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/CodebyAbhishek123"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-accent text-zinc-400 hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/abhishek-kumar-63b97b315"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-accent text-zinc-400 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:abhishekkumar04158@gmail.com"
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-accent text-zinc-400 hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </motion.a>
          </div>
        </div>

        {/* Right Column: Premium Photo Card (Prominent size ~ 45-50% width on desktop) */}
        <div 
          ref={avatarRef} 
          className="lg:col-span-6 flex justify-center items-center order-1 lg:order-2 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[440px] xl:max-w-[480px] aspect-square mx-auto lg:mr-0"
        >
          <div className="relative group w-full h-full">
            {/* Background cyan glow rings */}
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-tr from-accent to-transparent opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
            <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-tr from-accent to-zinc-800 opacity-15 blur-md group-hover:opacity-35 transition-opacity duration-500" />

            {/* Glass main frame */}
            <div className="absolute inset-0 rounded-[32px] border border-white/10 bg-[#070708]/80 backdrop-blur-md overflow-hidden p-3.5 shadow-2xl group-hover:border-accent/30 transition-all duration-300">
              <div className="h-full w-full rounded-[22px] overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpeg"
                  alt="Abhishek Kumar Profile"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
