'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeader 
        title="My Journey" 
        subtitle="Professional experience and academic milestones." 
      />
      
      <div className="relative max-w-4xl mx-auto mt-16">
        {/* Timeline vertical line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-white/10 -translate-x-1/2 hidden md:block"></div>

        <div className="space-y-12">
          {portfolioData.experience.map((exp, idx) => (
            <TimelineItem 
              key={idx} 
              data={exp} 
              index={idx} 
              isLeft={idx % 2 === 0} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ data, index, isLeft }: { data: any; index: number; isLeft: boolean }) {
  return (
    <div className={`relative flex flex-col md:flex-row items-center justify-between md:mb-8 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
      {/* Circle dot on timeline */}
      <div className="absolute left-0 md:left-1/2 top-0 md:top-6 w-10 h-10 bg-white dark:bg-cyber-bg border-4 border-cyber-accent rounded-full -translate-x-1/2 z-20 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,65,0.3)]">
        <FaBriefcase size={14} className="text-cyber-accent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className={`w-full md:w-[45%] pl-10 md:pl-0 mt-2 md:mt-0 ${isLeft ? 'md:text-left' : 'md:text-right'}`}
      >
        <div className="bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border p-8 rounded-3xl hover:border-cyber-accent/30 transition-all shadow-sm">
          <span className="inline-block text-xs font-mono font-bold text-cyber-accent mb-3 bg-cyber-accent/10 px-3 py-1 rounded-full uppercase tracking-widest">
            {data.duration}
          </span>
          <h3 className="text-xl font-bold mb-1">{data.role}</h3>
          <h4 className="text-slate-500 dark:text-slate-400 font-medium mb-4">{data.company}</h4>
          
          <ul className={`space-y-3 ${isLeft ? 'text-left' : 'md:text-right text-left'}`}>
            {data.achievements.map((item: string, i: number) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-cyber-muted leading-relaxed">
                <span className={`text-cyber-accent shrink-0 ${isLeft ? '' : 'md:hidden'}`}>▹</span>
                <span>{item}</span>
                <span className={`text-cyber-accent shrink-0 hidden md:block ${isLeft ? 'hidden' : ''}`}>◃</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
      
      {/* Spacer for mobile */}
      <div className="md:w-[45%] hidden md:block"></div>
    </div>
  )
}
