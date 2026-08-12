"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Send, Copy, Check, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Form states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const containerRef = useRef<HTMLDivElement>(null);

  const validateForm = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    
    if (!message.trim()) newErrors.message = "Message cannot be empty";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("abhishekkumar04158@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate network request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Trigger celebratory confetti
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#00f2fe", "#ffffff", "#008fa0"],
    });

    // Reset inputs
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 bg-[#050505] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-accent/2 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-5 flex flex-col space-y-8">
          <div className="flex flex-col space-y-3">
            <div className="flex items-center space-x-2">
              <span className="h-1 w-8 bg-accent rounded-full" />
              <span className="text-xs md:text-sm font-mono tracking-widest text-accent uppercase font-semibold">
                Get In Touch
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
              Let&apos;s build something together.
            </h2>
            <p className="text-zinc-400 font-light text-base sm:text-lg leading-relaxed">
              Have an idea, project, or internship opportunity? Feel free to reach out. I am currently available for new roles and collaborations.
            </p>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all group">
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 rounded-lg bg-accent/5 border border-accent/10">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 uppercase block">Email Me</span>
                  <a
                    href="mailto:abhishekkumar04158@gmail.com"
                    className="text-white hover:text-accent font-medium transition-colors break-all"
                  >
                    abhishekkumar04158@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-zinc-900 border border-white/5 hover:border-accent/40 text-zinc-400 hover:text-white transition-all cursor-pointer"
                title="Copy to clipboard"
              >
                {copied ? <Check className="h-4.5 w-4.5 text-accent" /> : <Copy className="h-4.5 w-4.5" />}
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com/CodebyAbhishek123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-zinc-400 hover:text-accent transition-colors text-sm font-semibold"
              >
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700">|</span>
              <a
                href="https://www.linkedin.com/in/abhishek-kumar-63b97b315"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-zinc-400 hover:text-accent transition-colors text-sm font-semibold"
              >
                <Linkedin className="h-5 w-5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form Container */}
        <div className="lg:col-span-7 w-full">
          <div className="glass p-6 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  <h3 className="text-xl font-display font-semibold text-white mb-6">
                    Send a Message
                  </h3>
                  
                  {/* Name Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-zinc-400 uppercase">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm focus:outline-none transition-colors ${
                        errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent"
                      }`}
                      placeholder="Abhishek Kumar"
                    />
                    {errors.name && (
                      <span className="text-red-400 text-xs flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-zinc-400 uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm focus:outline-none transition-colors ${
                        errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent"
                      }`}
                      placeholder="abhishekkumar04158@gmail.com"
                    />
                    {errors.email && (
                      <span className="text-red-400 text-xs flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-zinc-400 uppercase">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm focus:outline-none transition-colors resize-none ${
                        errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent"
                      }`}
                      placeholder="Let's build something amazing together..."
                    />
                    {errors.message && (
                      <span className="text-red-400 text-xs flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2 py-4 px-6 bg-white hover:bg-accent hover:shadow-[0_0_20px_rgba(0,242,254,0.3)] text-black hover:text-black font-semibold rounded-xl cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="text-center py-12 px-4 flex flex-col items-center justify-center space-y-5"
                >
                  <div className="h-16 w-16 rounded-full bg-accent/10 border border-accent flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                    <Check className="h-8 w-8 text-accent animate-bounce" />
                  </div>
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    Message Received!
                  </h3>
                  <p className="text-zinc-400 font-light text-sm max-w-sm leading-relaxed">
                    Thank you for reaching out. Your message has been sent successfully. Abhishek will get back to you as soon as possible!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2.5 rounded-xl border border-white/10 hover:border-accent bg-transparent hover:bg-accent/5 font-semibold text-xs text-zinc-300 hover:text-white transition-all cursor-pointer"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
