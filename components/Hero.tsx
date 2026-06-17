"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";

const roles = [
  "Software Engineer",
  "Distributed Systems Enthusiast",
  "Creative Technologist",
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentRole = roles[currentRoleIndex];

    if (!isDeleting && displayedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayedText((prev) =>
            isDeleting ? currentRole.substring(0, prev.length - 1) : currentRole.substring(0, prev.length + 1)
          );
        },
        isDeleting ? 50 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container px-6 flex flex-col items-start max-w-5xl"
      >
        <motion.p variants={itemVariants} className="text-accent-dark font-mono text-sm md:text-base mb-4 tracking-wide">
          01. Hi, my name is
        </motion.p>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-2">
          Getasil Setegn
        </motion.h1>
        
        <motion.div variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-400 mb-6 flex items-center h-12 md:h-16">
          <span className="min-w-[300px] md:min-w-[500px]">
            {displayedText}
            <span className="animate-pulse text-accent-dark">|</span>
          </span>
        </motion.div>

        <motion.p variants={itemVariants} className="text-zinc-400 max-w-2xl text-lg md:text-xl leading-relaxed mb-10">
          Pursuing technical depth at <span className="text-accent-dark font-medium">Woldia University</span>. 
          I bridge the gap between rigorous engineering principles and creative execution, building software that is as efficient as it is elegant.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <MagneticButton>
            <a href="#projects" className="flex items-center justify-center gap-2 px-8 py-4 bg-accent-dark hover:bg-accent-light transition-colors text-white font-medium rounded-md w-full sm:w-auto">
              View Projects
              <ArrowRight size={18} />
            </a>
          </MagneticButton>
          
          <MagneticButton>
            <a href="#contact" className="flex items-center justify-center gap-2 px-8 py-4 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800/50 transition-colors text-zinc-300 font-medium rounded-md w-full sm:w-auto glass">
              Get In Touch
              <Mail size={18} />
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
      >
        <ChevronDown className="text-zinc-500" size={32} />
      </motion.div>
    </section>
  );
}
