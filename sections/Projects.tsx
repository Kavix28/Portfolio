'use client'

import { useState } from 'react'
import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa'
import GithubProjects from '@/components/GithubProjects'

const categories = ["All", "Machine Learning", "Web Development", "Research"]

export default function Projects() {
  const [filter, setFilter] = useState("All")

  const filteredProjects = portfolioData.projects.filter(project => 
    filter === "All" || project.category === filter
  )

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeader 
        title="Featured Work" 
        subtitle="Exploring the intersection of AI, Web, and Optimization." 
      />
      
      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mt-10 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === cat 
                ? "bg-cyber-accent text-black shadow-[0_0_15px_rgba(0,255,65,0.4)]" 
                : "bg-slate-100 dark:bg-white/5 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border rounded-3xl p-8 hover:border-cyber-accent/50 transition-all card-glow relative overflow-hidden"
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-cyber-accent group-hover:scale-110 transition-transform">
                    <FaFolder size={24} />
                  </div>
                  <div className="flex gap-4">
                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                        title="GitHub Repo"
                      >
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.demoLink && (
                      <a 
                        href={project.demoLink} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl text-slate-400 hover:text-cyber-accent transition-colors"
                        title="Live Demo"
                      >
                        <FaExternalLinkAlt size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-cyber-accent bg-cyber-accent/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyber-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 dark:text-cyber-muted text-sm leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.technologiesUsed.map((tech, i) => (
                    <span 
                      key={i} 
                      className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 py-1"
                    >
                      #{tech.replace(/\s+/g, '').toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative gradient corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyber-accent/5 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <GithubProjects />
    </section>
  )
}
