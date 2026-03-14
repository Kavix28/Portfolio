'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/data/portfolioData'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import Link from 'next/link'

export default function Hero() {
  const sequence = portfolioData.roles.flatMap(role => [role, 2000])

  return (
    <section className="min-h-[80vh] flex flex-col justify-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-cyber-accent font-mono text-sm tracking-widest uppercase mb-4"
        >
          <span className="w-10 h-[1px] bg-cyber-accent"></span>
          Welcome to my portfolio
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-tight mb-6">
          Hi, I&apos;m <br />
          <span className="gradient-text">
            {portfolioData.name}
          </span>
        </h1>

        <div className="text-2xl md:text-4xl font-semibold text-slate-700 dark:text-slate-300 mb-8 h-12">
          <TypeAnimation
            sequence={sequence}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="inline-block"
          />
        </div>

        <p className="max-w-2xl text-slate-600 dark:text-cyber-muted text-lg md:text-xl leading-relaxed mb-10">
          {portfolioData.bio}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <Link 
            href="#projects" 
            className="px-8 py-4 bg-cyber-accent text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,255,65,0.3)]"
          >
            View Projects
          </Link>
          <Link 
            href="#contact" 
            className="px-8 py-4 border-2 border-slate-200 dark:border-cyber-border font-bold rounded-full hover:bg-slate-50 dark:hover:bg-white/5 transition-all"
          >
            Contact Me
          </Link>
          
          <div className="flex items-center gap-5 ml-2 md:ml-6">
            <a 
              href={portfolioData.socialLinks.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-black dark:hover:text-white transition-colors p-2"
              aria-label="GitHub"
            >
              <FaGithub size={28} />
            </a>
            <a 
              href={portfolioData.socialLinks.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-[#0077b5] transition-colors p-2"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={28} />
            </a>
            <a 
              href={`mailto:${portfolioData.socialLinks.email}`} 
              className="text-slate-400 hover:text-red-500 transition-colors p-2"
              aria-label="Email"
            >
              <FaEnvelope size={28} />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Decorative background elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-cyber-accent/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] -z-10"></div>
    </section>
  )
}
