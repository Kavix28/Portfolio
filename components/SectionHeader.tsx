'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="text-3xl md:text-4xl font-extrabold text-cyber-text tracking-tight flex items-center gap-3"
      >
        <span className="text-cyber-accent text-xl">{'//'}</span> {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-lg text-cyber-muted max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
