import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Experience from '@/sections/Experience'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import Certifications from '@/sections/Certifications'
import Education from '@/sections/Education'
import Contact from '@/sections/Contact'
import Blog from '@/sections/Blog'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Blog />
      <Contact />
    </>
  )
}
