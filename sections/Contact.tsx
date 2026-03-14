'use client'

import { portfolioData } from '@/data/portfolioData'
import SectionHeader from '@/components/SectionHeader'
import { motion } from 'framer-motion'
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const formData = new FormData(form)
    const json = JSON.stringify(Object.fromEntries(formData))

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: json,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 pb-20">
      <SectionHeader
        title="Start a Conversation"
        subtitle="Open to internships, research collaborations, and revolutionary projects."
      />

      <div className="flex flex-col lg:flex-row gap-16 mt-16 max-w-6xl mx-auto">
        {/* Contact info cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/3 space-y-6"
        >
          <div className="p-8 bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border rounded-3xl space-y-8 h-full">
            <p className="text-lg font-medium text-slate-600 dark:text-cyber-muted leading-relaxed">
              Have an idea or a position? I&apos;m currently available and would love to hear from you.
            </p>

            <div className="space-y-6">
              <ContactCard 
                href={`mailto:${portfolioData.contact.email}`} 
                icon={<FaEnvelope size={20} />} 
                label="Email" 
                value={portfolioData.contact.email} 
              />
              <ContactCard 
                icon={<FaPhone size={20} />} 
                label="Phone" 
                value={portfolioData.contact.phone} 
              />
              <ContactCard 
                icon={<FaMapMarkerAlt size={20} />} 
                label="Location" 
                value={portfolioData.contact.location} 
              />
            </div>

            <div className="flex gap-4 pt-6 border-t border-slate-100 dark:border-white/5">
              <SocialIcon href={portfolioData.socialLinks.github} icon={<FaGithub size={20} />} />
              <SocialIcon href={portfolioData.socialLinks.linkedin} icon={<FaLinkedin size={20} />} />
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-2/3"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-cyber-card border border-slate-200 dark:border-cyber-border p-10 rounded-[2.5rem] space-y-8 shadow-xl relative overflow-hidden"
          >
            <input type="hidden" name="access_key" value={portfolioData.contact.web3formsKey} />
            <input type="hidden" name="subject" value={`Portfolio Message from ${portfolioData.name}`} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputField label="Name" name="name" placeholder="Full Name" required />
              <InputField label="Email" name="email" type="email" placeholder="email@address.com" required />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">Message</label>
              <textarea
                name="message"
                required
                rows={6}
                className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 focus:border-cyber-accent text-slate-900 dark:text-white px-6 py-4 rounded-3xl outline-none transition-all text-sm placeholder-slate-400 resize-none shadow-inner"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group px-10 py-5 bg-cyber-accent text-black font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 active:scale-95 transition-all text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-3 shadow-[0_10px_30px_rgba(0,255,65,0.2)]"
              >
                {status === 'sending' ? 'Sending' : 'Send'}
                <FaPaperPlane size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

              {status === 'success' && (
                <p className="text-sm text-emerald-500 font-bold animate-pulse">✓ Sent successfully!</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-500 font-bold">Error sending, try again.</p>
              )}
            </div>
            
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyber-accent/5 rounded-bl-[100px] pointer-events-none"></div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

function ContactCard({ icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const content = (
    <>
      <span className="w-12 h-12 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center text-cyber-accent shadow-sm group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <div>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest mb-1">{label}</p>
        <p className="text-sm text-slate-800 dark:text-white font-mono break-all">{value}</p>
      </div>
    </>
  )

  if (href) {
    return (
      <a href={href} className="flex items-center gap-5 group cursor-pointer">{content}</a>
    )
  }

  return (
    <div className="flex items-center gap-5 group">{content}</div>
  )
}

function SocialIcon({ href, icon }: { href: string; icon: any }) {
  return (
    <a href={href} target="_blank" rel="noreferrer"
      className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-cyber-accent hover:border-cyber-accent transition-all hover:-translate-y-1 shadow-sm">
      {icon}
    </a>
  )
}

function InputField({ label, name, type = "text", placeholder, required = false }: any) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 focus:border-cyber-accent text-slate-900 dark:text-white px-6 py-4 rounded-full outline-none transition-all text-sm placeholder-slate-400 shadow-inner"
        placeholder={placeholder}
      />
    </div>
  )
}
