import { useState, useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import ProblemSection from './components/ProblemSection.jsx'
import ThesisSection from './components/ThesisSection.jsx'
import ExperimentsSection from './components/ExperimentsSection.jsx'
import ResultsSection from './components/ResultsSection.jsx'
import ClaimsSection from './components/ClaimsSection.jsx'
import CounterclaimsSection from './components/CounterclaimsSection.jsx'
import VerdictSection from './components/VerdictSection.jsx'

const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'thesis', label: 'Thesis' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'results', label: 'Results' },
  { id: 'claims', label: 'Claims' },
  { id: 'counterclaims', label: 'Critiques' },
  { id: 'verdict', label: 'Verdict' },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement
      const scrolled = el.scrollTop || document.body.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setScrollProgress(total > 0 ? scrolled / total : 0)

      // Determine active section
      const sectionEls = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean)
      const navH = 70
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const rect = sectionEls[i].getBoundingClientRect()
        if (rect.top <= navH + 40) {
          setActiveSection(SECTIONS[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Nav sections={SECTIONS} activeSection={activeSection} scrollProgress={scrollProgress} />
      <main>
        <Hero />
        <ProblemSection />
        <ThesisSection />
        <ExperimentsSection />
        <ResultsSection />
        <ClaimsSection />
        <CounterclaimsSection />
        <VerdictSection />
      </main>
    </>
  )
}
