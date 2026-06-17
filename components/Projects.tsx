"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "@/lib/data";
import { ExternalLink, Github, X } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-sm font-mono text-accent-dark tracking-widest uppercase mb-2">04. Work</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Selected Projects</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.title}
              layoutId={`card-${project.title}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer glass rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 transition-colors"
            >
              <div className="aspect-[16/9] w-full bg-zinc-800 relative overflow-hidden">
                {/* Visual placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 group-hover:scale-105 transition-transform duration-500 ease-out flex items-center justify-center">
                    <div className="w-1/2 h-1/2 rounded-xl bg-zinc-700/30 flex items-center justify-center text-zinc-500 font-mono text-sm border border-zinc-700/50">
                        [Screenshot: {project.title}]
                    </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/20 to-transparent opacity-80" />
              </div>
              
              <div className="p-6 md:p-8">
                <motion.h4 layoutId={`title-${project.title}`} className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </motion.h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs font-mono text-accent-light bg-accent-light/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs font-mono text-zinc-500 px-2 py-1">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={`card-${selectedProject.title}`}
              className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-full"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="aspect-video w-full bg-zinc-800 relative shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                    <div className="w-1/2 h-1/2 rounded-xl bg-zinc-700/30 flex items-center justify-center text-zinc-500 font-mono border border-zinc-700/50">
                        [Full Screenshot: {selectedProject.title}]
                    </div>
                  </div>
              </div>
              
              <div className="p-6 md:p-10 overflow-y-auto">
                <motion.h4 layoutId={`title-${selectedProject.title}`} className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {selectedProject.title}
                </motion.h4>
                
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
                  {selectedProject.description}
                </p>
                
                <div className="mb-10">
                  <h5 className="text-sm font-mono text-zinc-500 mb-3">Technologies</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-sm font-mono text-accent-light bg-accent-light/10 px-3 py-1.5 rounded-md border border-accent-light/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-md hover:bg-zinc-200 transition-colors"
                  >
                    <Github size={18} />
                    View Source
                  </a>
                  <button className="flex items-center gap-2 px-6 py-3 glass border border-zinc-700 text-white font-medium rounded-md hover:bg-zinc-800 transition-colors opacity-50 cursor-not-allowed" title="Demo not available">
                    <ExternalLink size={18} />
                    Live Demo
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
