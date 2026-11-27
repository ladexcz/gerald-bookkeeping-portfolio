import { memo } from 'react'
import { Contact, CtaBand, Footer } from './components/Contact'
import { Nav, TopBar } from './components/Header'
import { Hero } from './components/Hero'
import { ArrowUpIcon } from './components/Icons'
import { About, Experience, Portfolio, Process, Services, Skills, Tools } from './components/Sections'
import { SECTION_IDS } from './data'
import { useScrollState } from './hooks/effects'

/** The static page content. Memoized so it does not re-render on every scroll frame. */
const PageContent = memo(function PageContent() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Skills />
      <Portfolio />
      <Experience />
      <Process />
      <Tools />
      <CtaBand />
      <Contact />
      <Footer />
    </>
  )
})

export default function App() {
  const { progress, active, scrollY } = useScrollState(SECTION_IDS)
  const showToTop = scrollY > 600

  return (
    <>
      {/* Effect: gold reading-progress bar */}
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <TopBar />
      <Nav active={active} scrolled={scrollY > 40} />
      <PageContent />

      <a
        href="#home"
        className={`to-top ${showToTop ? 'show' : ''}`}
        id="toTop"
        aria-label="Back to top"
        aria-hidden={!showToTop}
        tabIndex={showToTop ? undefined : -1}
      >
        {/* Effect: ring that fills as you scroll */}
        <svg className="to-top-ring" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" pathLength={100} style={{ strokeDashoffset: 100 - progress * 100 }} />
        </svg>
        <ArrowUpIcon />
      </a>
    </>
  )
}
