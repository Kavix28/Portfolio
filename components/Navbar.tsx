'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '@/data/portfolioData'
import Link from 'next/link'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from 'next-themes'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills',  href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const firstName = portfolioData.firstName || portfolioData.name.split(' ')[0]
  const lastName = portfolioData.lastName || portfolioData.name.split(' ')[1] || ''

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 backdrop-blur-md bg-white/70 dark:bg-[#050505]/80 border-b border-slate-200 dark:border-[#1a1a1a] shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-black text-xl tracking-tighter text-slate-800 dark:text-white"
          onClick={() => setMenuOpen(false)}
        >
          {firstName.toUpperCase()}
          <span className="text-[#00FF41]">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-500 dark:text-[#888]">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-black dark:hover:text-[#00FF41] transition-colors duration-200 relative group"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Tools + mobile toggle */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-all border border-slate-200 dark:border-white/5"
            aria-label="Toggle Theme"
          >
            {mounted && resolvedTheme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          
          <a
            href="#contact"
            className="hidden sm:inline-flex px-6 py-2.5 text-xs font-black uppercase tracking-widest rounded-full bg-slate-900 dark:bg-white text-white dark:text-black hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            Let&apos;s Talk
          </a>
          
          <button
            className="md:hidden p-2 text-slate-600 dark:text-[#888] hover:text-black dark:hover:text-white transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white dark:bg-[#0a0a0a] border-b border-slate-200 dark:border-[#1a1a1a]"
          >
            <ul className="flex flex-col px-6 py-8 gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-xl font-bold text-slate-800 dark:text-white hover:text-[#00FF41] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
