"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/lib/data";
import { Code2, Globe, Palette } from "lucide-react";

const getIconForCategory = (category: string) => {
  if (category.includes("Core")) return <Code2 size={20} />;
  if (category.includes("Web")) return <Globe size={20} />;
  return <Palette size={20} />;
};

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 bg-zinc-900/20">
      <div className="container px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-sm font-mono text-accent-dark tracking-widest uppercase mb-2">03. Toolkit</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Technical Mastery</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="glass p-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors"
            >
              <div className="flex items-center gap-3 mb-8 text-white">
                <div className="p-2 glass rounded-lg text-accent-light">
                  {getIconForCategory(category.category)}
                </div>
                <h4 className="text-xl font-bold">{category.category}</h4>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={itemVariants}
                    whileHover={{ y: -4, scale: 1.05 }}
                    className="px-4 py-2 rounded-full border border-zinc-700 bg-zinc-800/50 text-zinc-300 text-sm font-mono cursor-default shadow-sm hover:shadow-accent-dark/20 hover:border-accent-dark/50 transition-all"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
