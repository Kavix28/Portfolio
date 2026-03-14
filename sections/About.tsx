'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { GitHubCalendar } from 'react-github-calendar'
import { FaTerminal, FaCode, FaRobot, FaSearch } from 'react-icons/fa'

export default function About() {
  const introParagraphs = portfolioData.introduction.split('\n\n')

  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeader title="About Me" subtitle="My passion for technology and data." />
      
      <div className="flex flex-col lg:flex-row gap-16 items-start mt-16">
        {/* Left column: Text content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-3/5 space-y-8"
        >
          <div className="relative group">
            <div className="absolute -left-6 top-0 bottom-0 w-1.5 bg-cyber-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <p className="text-xl md:text-2xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {introParagraphs[0]}
            </p>
          </div>

          <div className="space-y-6 text-slate-600 dark:text-cyber-muted text-lg leading-relaxed border-l-2 border-slate-100 dark:border-white/5 pl-8 md:pl-12">
            {introParagraphs.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
            <Stat icon={<FaCode />} label="Languages" value="5+" />
            <Stat icon={<FaRobot />} label="AI Projects" value="4+" />
            <Stat icon={<FaSearch />} label="Research" value="2+" />
            <Stat icon={<FaTerminal />} label="Experience" value="1yr+" />
          </div>
        </motion.div>

        {/* Right column: Highlights panel */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-2/5 w-full"
        >
          <div className="bg-slate-50 dark:bg-cyber-card border border-slate-200 dark:border-cyber-border p-10 rounded-[3rem] shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 text-slate-200 dark:text-white/5 pointer-events-none group-hover:scale-125 transition-transform duration-700">
              <FaTerminal size={120} />
            </div>
            
            <h3 className="text-2xl font-black mb-8 relative z-10 flex items-center gap-3">
              <span className="w-2 h-8 bg-cyber-accent rounded-full"></span>
              QUICK FACTS
            </h3>
            
            <ul className="space-y-8 relative z-10">
              <Highlight label="Status" value="CSE Student @ VIT Bhopal" />
              <Highlight label="Location" value={portfolioData.contact.location} />
              <Highlight label="Specialization" value="AI/ML & Computer Vision" />
              <Highlight label="Goals" value="Research & Robust AI Systems" />
              <Highlight label="Contact" value={portfolioData.contact.email} isLink href={`mailto:${portfolioData.contact.email}`} />
            </ul>
          </div>
        </motion.div>
      </div>

      {/* GitHub Contribution Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 p-10 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] overflow-hidden"
      >
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-xl font-bold flex items-center gap-3">
            <FaCode size={20} className="text-cyber-accent" /> Coding Activity
          </h3>
          <div className="h-[1px] flex-grow bg-slate-200 dark:bg-white/10"></div>
          <span className="text-xs font-mono text-slate-400">@Kavix28</span>
        </div>
        
        <div className="flex justify-center overflow-x-auto pb-4">
          <GitHubCalendar 
            username="Kavix28" 
            blockSize={12}
            blockMargin={5}
            fontSize={12}
            theme={{
              light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
              dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
            }}
          />
        </div>
      </motion.div>
    </section>
  )
}

function Highlight({ label, value, isLink, href }: { label: string; value: string; isLink?: boolean; href?: string }) {
  return (
    <li className="flex flex-col gap-1">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{label}</span>
      {isLink ? (
        <a href={href} className="text-cyber-accent font-bold hover:underline break-all">{value}</a>
      ) : (
        <span className="text-slate-800 dark:text-slate-300 font-bold">{value}</span>
      )}
    </li>
  )
}

function Stat({ icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex flex-col p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 group hover:border-cyber-accent/50 transition-all">
      <span className="text-cyber-accent mb-2 group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-xl font-bold dark:text-white">{value}</span>
      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">{label}</span>
    </div>
  )
}
