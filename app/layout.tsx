import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AIChatbot from '@/components/AIChatbot'
import { portfolioData } from '@/data/portfolioData'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: `${portfolioData.name} | ${portfolioData.title}`,
  description: portfolioData.bio,
  keywords: ['portfolio', 'developer', 'AI', 'ML', 'data analyst', portfolioData.name],
  authors: [{ name: portfolioData.name }],
  openGraph: {
    title: `${portfolioData.name} | ${portfolioData.title}`,
    description: portfolioData.bio,
    type: 'website',
  },
}

import { ThemeProvider } from '@/components/ThemeProvider'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased min-h-screen flex flex-col relative bg-white dark:bg-cyber-bg text-slate-900 dark:text-cyber-text selection:bg-cyber-accent selection:text-black transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {/* Ambient Grid Background */}
          <div className="fixed inset-0 z-[-1] pointer-events-none bg-grid opacity-30" />
          {/* Blue glow at top */}
          <div
            className="fixed inset-0 z-[-1] pointer-events-none opacity-50 dark:opacity-100"
            style={{
              background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(0,100,255,0.08) 0%, transparent 70%)',
            }}
          />
          <Navbar />
          <main className="flex-grow w-full max-w-5xl mx-auto px-6 sm:px-8 pt-28 pb-12 space-y-32">
            {children}
          </main>
          <Footer />
          <AIChatbot />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
