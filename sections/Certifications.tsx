'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaAward } from 'react-icons/fa'

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24">
      <SectionHeader 
        title="Badges & Credentials" 
        subtitle="Verification of my expertise and commitment to continuous growth." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {portfolioData.certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.05 }}
            className="flex flex-col p-8 bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border rounded-3xl hover:border-cyber-accent/40 shadow-sm transition-all group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-4 relative z-10">
              <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-2xl text-cyber-accent">
                <FaAward size={22} />
              </div>
              {cert.link && (
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2 text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  <FaExternalLinkAlt size={16} />
                </a>
              )}
            </div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-1 group-hover:text-cyber-accent transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm font-bold text-[#00FF41] mb-3 uppercase tracking-widest bg-cyber-accent/5 inline-block rounded overflow-hidden">
                {cert.issuer}
              </p>
              
              <div className="text-[10px] font-mono text-slate-400 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                {cert.date}
              </div>
              
              <p className="text-sm text-slate-600 dark:text-cyber-muted leading-relaxed">
                {cert.description}
              </p>
            </div>

            {/* Background glow */}
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-cyber-accent/5 rounded-tl-full -z-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
