'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeader 
        title="Technical Arsenal" 
        subtitle="The technologies and tools I use to bring ideas to life." 
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        {portfolioData.skills.map((skillGroup, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: idx * 0.1 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl p-3 bg-slate-100 dark:bg-white/5 rounded-2xl">
                {skillGroup.icon}
              </span>
              <h3 className="text-xl font-bold tracking-tight">
                {skillGroup.category}
              </h3>
            </div>

            <div className="grid gap-6">
              {skillGroup.items.map((skill, i) => (
                <SkillBar key={i} name={skill.name} level={skill.level} index={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setWidth(level), 200 + index * 100)
    return () => clearTimeout(timer)
  }, [level, index])

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="font-semibold text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs font-mono text-cyber-accent bg-cyber-accent/10 px-2 py-0.5 rounded">
          {level}%
        </span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-emerald-500 to-cyber-accent rounded-full relative"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>
        </motion.div>
      </div>
    </div>
  )
}
