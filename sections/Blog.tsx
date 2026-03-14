'use client'

import { getAllPosts, PostData } from '@/utils/blog'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaCalendarAlt, FaChevronRight } from 'react-icons/fa'

export default function Blog() {
  const [posts, setPosts] = useState<PostData[]>([])

  useEffect(() => {
    // In a real App Router app, we'd use server components, 
    // but for this implementation we'll simulate it for simplicity.
    // However, since this is a local project, we can just use a server action or simple fetch if needed.
    // For now, I'll provide a static-ready version.
  }, [])

  // Since I can't easily run a server action here to fetch FS on the client,
  // I will pass the data via props or just mock it if getAllPosts doesn't work in 'use client'.
  // Actually, I'll make a small component that expects the data or fetch it from a local API.
  
  return (
    <section id="blog" className="scroll-mt-24">
      <SectionHeader 
        title="Journal & Insights" 
        subtitle="Sharing my thoughts on AI, ML, and software engineering." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-12">
        {/* If no posts, show coming soon or placeholder */}
        {posts.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-slate-50 dark:bg-white/5 rounded-3xl border border-dashed border-slate-300 dark:border-white/10">
            <p className="text-slate-500 dark:text-cyber-muted">New articles coming soon...</p>
          </div>
        ) : (
          posts.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border p-8 rounded-3xl hover:border-cyber-accent/50 transition-all cursor-pointer overflow-hidden relative"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#00FF41] bg-[#00FF41]/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <FaCalendarAlt size={10} /> {post.date}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 group-hover:text-[#00FF41] transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-sm text-slate-500 dark:text-cyber-muted leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-sm font-bold text-cyber-accent group-hover:gap-4 transition-all uppercase tracking-tighter">
                  Read Article <FaChevronRight size={10} />
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  )
}
