'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <SectionHeader 
        title="Academic Foundation" 
        subtitle="Where I developed my core principles of engineering and research." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {portfolioData.education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.1 }}
            className="p-10 bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border rounded-3xl hover:border-cyber-accent group transition-all relative overflow-hidden"
          >
            <div className="absolute top-8 right-8 text-slate-100 dark:text-white/5 -z-0">
              <FaGraduationCap size={80} />
            </div>

            <div className="relative z-10">
              <span className="text-xs font-mono font-bold text-cyber-accent bg-cyber-accent/10 px-4 py-1.5 rounded-full uppercase tracking-tighter mb-6 inline-block">
                {edu.duration}
              </span>
              <h3 className="text-2xl font-black mb-2 leading-tight group-hover:text-cyber-accent transition-colors">
                {edu.degree}
              </h3>
              <p className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-6">
                {edu.institution}
              </p>
              <div className="w-12 h-1 bg-cyber-accent mb-6 rounded-full group-hover:w-full transition-all duration-500"></div>
              <p className="text-slate-600 dark:text-cyber-muted leading-relaxed">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
