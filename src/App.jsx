import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WorkSection from './components/WorkSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import AboutSection from './components/AboutSection'
import ContactFooter from './components/ContactFooter'
import ProjectModal from './components/ProjectModal'
import ShowreelModal from './components/ShowreelModal'
import TunnelQuizCaseStudy from './components/TunnelQuizCaseStudy'
import { projects } from './data/portfolioData'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [reelOpen, setReelOpen] = useState(false)

  // Support direct hash links like #case-study/tunnelquiz
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#case-study/tunnelquiz') {
        const tq = projects.find((p) => p.id === 'tunnelquiz')
        if (tq) setSelectedProject(tq)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project)
    if (project?.id === 'tunnelquiz') {
      window.history.replaceState(null, '', '#case-study/tunnelquiz')
    }
  }, [])

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null)
    if (window.location.hash === '#case-study/tunnelquiz') {
      window.history.replaceState(null, '', '#work')
    }
  }, [])

  const handleNavigateProject = useCallback(
    (direction) => {
      if (!selectedProject) return
      const currentIdx = projects.findIndex((p) => p.id === selectedProject.id)
      const nextIdx = (currentIdx + direction + projects.length) % projects.length
      handleSelectProject(projects[nextIdx])
    },
    [selectedProject, handleSelectProject],
  )

  const isFullCaseStudy = selectedProject?.id === 'tunnelquiz'

  return (
    <>
      <Header onOpenReel={() => setReelOpen(true)} />
      <main>
        <Hero onOpenReel={() => setReelOpen(true)} />
        <WorkSection onSelectProject={handleSelectProject} />
        <CapabilitiesSection />
        <AboutSection />
      </main>
      <ContactFooter />

      {isFullCaseStudy ? (
        <TunnelQuizCaseStudy
          onClose={handleCloseProject}
          onNextProject={() => handleNavigateProject(1)}
        />
      ) : (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
          onNavigate={handleNavigateProject}
        />
      )}

      <ShowreelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  )
}
