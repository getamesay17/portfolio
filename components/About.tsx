"use client";

import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-sm font-mono text-accent-dark tracking-widest uppercase mb-2">02. About Me</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">The Builder's Mindset</h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 text-zinc-400 leading-relaxed text-lg"
          >
            <motion.p variants={itemVariants}>
              Currently entering my final stretch at Woldia University, my journey in Software Engineering has been defined by a relentless pursuit of "Technical Elegance". I believe that software should not just solve problems&mdash;it should do so with precision and grace.
            </motion.p>
            <motion.p variants={itemVariants}>
              My approach combines a deep understanding of core systems with a creative instinct for user-centric design. Whether I'm optimizing a database or refining a UI, my goal is always to deliver high-performance digital experiences.
            </motion.p>
            <motion.p variants={itemVariants}>
              Beyond writing code, I create content, edit video, and design visual interfaces — skills that shape how I think about user experience long before a single line of frontend code is written. I see software not just as logic that runs, but as an experience that's felt.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group mx-auto max-w-sm w-full aspect-square md:aspect-[4/5] lg:ml-auto"
          >
            <div className="absolute inset-0 rounded-2xl border border-zinc-700 bg-zinc-800/50 translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500 glass" />
            <div className="absolute inset-0 rounded-2xl overflow-hidden glass border border-zinc-700 bg-zinc-900/80 z-10 p-2">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden relative">
                {/* Placeholder for an image */}
                <div className="absolute inset-0 flex items-center justify-center text-zinc-600 font-mono text-sm flex-col gap-4">
                  <div className="w-24 h-24 rounded-full border border-zinc-700 flex items-center justify-center">
                     [Photo]
                  </div>
                  <span>Getasil Setegn</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
