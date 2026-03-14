'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaStar, FaCodeBranch } from 'react-icons/fa'
import { portfolioData } from '@/data/portfolioData'

interface Repo {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  language: string
  forks_count: number
}

export default function GithubProjects() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch(`https://api.github.com/users/${portfolioData.githubUsername}/repos?sort=updated&per_page=6`)
        const data = await res.json()
        if (Array.isArray(data)) {
          setRepos(data.filter(r => !r.fork).slice(0, 4))
        }
      } catch (err) {
        console.error("Failed to fetch Github repos", err)
      } finally {
        setLoading(false)
      }
    }
    fetchRepos()
  }, [])

  if (loading) return null

  return (
    <div className="mt-20">
      <div className="flex items-center gap-4 mb-10">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <FaGithub size={24} /> Recent GitHub Activity
        </h3>
        <div className="h-[1px] flex-grow bg-slate-200 dark:bg-white/10"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {repos.map((repo, idx) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl hover:border-cyber-accent transition-all group overflow-hidden relative"
          >
            <div className="flex flex-col h-full relative z-10">
              <h4 className="font-bold text-slate-800 dark:text-white group-hover:text-cyber-accent transition-colors mb-2 truncate">
                {repo.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-cyber-muted line-clamp-2 mb-4 h-8">
                {repo.description || "No description provided."}
              </p>
              
              <div className="flex items-center justify-between text-[10px] font-mono mt-auto pt-4 border-t border-slate-200 dark:border-white/5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyber-accent"></span>
                  {repo.language || "Unknown"}
                </span>
                <div className="flex gap-4">
                  <span className="flex items-center gap-1">
                    <FaStar size={10} className="text-yellow-500" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCodeBranch size={10} /> {repo.forks_count}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Background pattern */}
            <div className="absolute -bottom-4 -right-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <FaGithub size={100} />
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  )
}
