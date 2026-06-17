"use client";

import { motion } from "framer-motion";
import { Github, Mail, Send, Instagram } from "lucide-react";
import { socialLinks } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github size={20} />,
  mail: <Mail size={20} />,
  telegram: <Send size={20} />,
  instagram: <Instagram size={20} />,
};

export default function SocialDock() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 glass rounded-full p-3"
    >
      {socialLinks.map((link) => (
        <motion.a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group p-2 text-zinc-400 hover:text-accent-dark transition-colors"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.92 }}
        >
          {iconMap[link.icon]}
          
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 rounded-md glass text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 font-mono text-zinc-300 pointer-events-none whitespace-nowrap">
            {link.name}
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
}
