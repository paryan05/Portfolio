import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WorkSection from './components/WorkSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import ToolkitDialSection from './components/ToolkitDialSection'
import AboutSection from './components/AboutSection'
import ContactFooter from './components/ContactFooter'
import CustomCursor from './components/CustomCursor'
import ProjectModal from './components/ProjectModal'
import ShowreelModal from './components/ShowreelModal'
import TunnelQuizCaseStudy from './components/TunnelQuizCaseStudy'
import DesignSystemCaseStudy from './components/DesignSystemCaseStudy'
import ZidioCaseStudy from './components/ZidioCaseStudy'
import CskCaseStudy from './components/CskCaseStudy'
import { projects } from './data/portfolioData'

const FULL_CASE_STUDIES = {
  tunnelquiz: '#case-study/tunnelquiz',
  'tunnelquiz-ds': '#case-study/tunnelquiz-ds',
  'zidio-learning': '#case-study/zidio-learning',
  'csk-fansite': '#case-study/csk-fansite',
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [reelOpen, setReelOpen] = useState(false)
  const bgRef = useRef(null)

  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.inert = Boolean(selectedProject || reelOpen)
    }
    document.title = selectedProject
      ? `${selectedProject.title} · Aryan P.`
      : 'Aryan P. · Product Designer & AI Prototyper'
  }, [selectedProject, reelOpen])

  // Support direct hash links & browser Back/Forward closing case studies
  useEffect(() => {
    const syncFromHash = () => {
      const match = Object.entries(FULL_CASE_STUDIES).find(
        ([, hash]) => window.location.hash === hash,
      )
      if (match) {
        const project = projects.find((p) => p.id === match[0])
        if (project) setSelectedProject(project)
      } else {
        setSelectedProject(null)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [])

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project)
    const hash = project ? FULL_CASE_STUDIES[project.id] : null
    if (hash) {
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash)
      }
    } else if (Object.values(FULL_CASE_STUDIES).includes(window.location.hash)) {
      window.history.replaceState(null, '', '#work')
    }
  }, [])

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null)
    if (Object.values(FULL_CASE_STUDIES).includes(window.location.hash)) {
      window.history.replaceState(null, '', '#work')
    }
  }, [])

  const handleOpenById = useCallback(
    (id) => {
      const target = projects.find((p) => p.id === id)
      if (target) handleSelectProject(target)
    },
    [handleSelectProject],
  )

  const handleContactFromModal = useCallback(() => {
    setSelectedProject(null)
    if (Object.values(FULL_CASE_STUDIES).includes(window.location.hash)) {
      window.history.replaceState(null, '', '#contact')
    }
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    })
  }, [])

  const isTunnelQuiz = selectedProject?.id === 'tunnelquiz'
  const isDesignSystem = selectedProject?.id === 'tunnelquiz-ds'
  const isZidio = selectedProject?.id === 'zidio-learning'
  const isCsk = selectedProject?.id === 'csk-fansite'

  return (
    <>
      <div ref={bgRef}>
        <Header onOpenReel={() => setReelOpen(true)} />
        <main>
          <Hero onOpenReel={() => setReelOpen(true)} />
          <WorkSection onSelectProject={handleSelectProject} />
          <CapabilitiesSection />
          <ToolkitDialSection />
          <AboutSection />
        </main>
        <ContactFooter />
      </div>

      {isTunnelQuiz ? (
        <TunnelQuizCaseStudy
          onClose={handleCloseProject}
        />
      ) : isDesignSystem ? (
        <DesignSystemCaseStudy
          onClose={handleCloseProject}
          onContact={handleContactFromModal}
        />
      ) : isZidio ? (
        <ZidioCaseStudy
          onClose={handleCloseProject}
          onOpenNext={() => handleOpenById('csk-fansite')}
        />
      ) : isCsk ? (
        <CskCaseStudy
          onClose={handleCloseProject}
          onOpenNext={() => handleOpenById('tunnelquiz')}
        />
      ) : (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
        />
      )}

      <ShowreelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
      <CustomCursor />
    </>
  )
}
