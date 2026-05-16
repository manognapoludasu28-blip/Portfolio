import { useEffect } from 'react'
import Navbar from './layout/Navbar'
import Footer from './layout/Footer'
import Background from './layout/Background'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis()

  useEffect(() => {
    document.documentElement.classList.add('snap-portfolio')
    return () => document.documentElement.classList.remove('snap-portfolio')
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-graphite text-slate-100">
      <Background />
      <Navbar />
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
