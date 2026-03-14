'use client'

import { portfolioData } from '@/data/portfolioData'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-[#222] mt-24 py-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-sm font-mono text-cyber-muted text-center md:text-left">
          <p>© {year} {portfolioData.name}. All rights reserved.</p>
          <p className="mt-1 opacity-70">Built with Next.js & Tailwind CSS.</p>
        </div>

        <div className="flex gap-6">
          <a href={portfolioData.socialLinks.github} target="_blank" rel="noreferrer" className="text-cyber-muted hover:text-cyber-accent transition-colors">
            <span className="sr-only">GitHub</span>
            <FaGithub size={20} />
          </a>
          <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-cyber-muted hover:text-cyber-accent transition-colors">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin size={20} />
          </a>
          <a href={`mailto:${portfolioData.contact.email}`} className="text-cyber-muted hover:text-cyber-accent transition-colors">
            <span className="sr-only">Email</span>
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
