import { useEffect, useState } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../projects/ProjectCard'
import FeaturedProject from '../projects/FeaturedProject'
import CaseModal from '../projects/CaseModal'
import { categoryLabels, featuredProject, visibleProjects, type Category, type Project } from '../../data/projects'

const CASE_PREFIX = '#case/'
const categories = (Object.keys(categoryLabels) as Category[]).filter(
  (category) => visibleProjects.some((project) => project.category === category),
)

function projectFromHash() {
  if (!location.hash.startsWith(CASE_PREFIX)) return null
  const id = location.hash.slice(CASE_PREFIX.length)
  return visibleProjects.find((project) => project.id === id) ?? null
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    const syncCase = () => setSelected(projectFromHash())
    syncCase()
    window.addEventListener('popstate', syncCase)
    window.addEventListener('hashchange', syncCase)
    return () => {
      window.removeEventListener('popstate', syncCase)
      window.removeEventListener('hashchange', syncCase)
    }
  }, [])

  function openCase(project: Project) {
    // O navegador guarda de onde o case foi aberto, inclusive ao usar voltar/avançar.
    history.pushState({ portfolioCase: true }, '', CASE_PREFIX + project.id)
    setSelected(project)
  }

  function closeCase() {
    setSelected(null)
    if (!location.hash.startsWith(CASE_PREFIX)) return
    if (history.state?.portfolioCase) {
      history.back()
    } else {
      history.replaceState(null, '', '#projetos')
      requestAnimationFrame(() => {
        const heading = document.getElementById('projetos-title')
        heading?.scrollIntoView({ block: 'start' })
        heading?.focus({ preventScroll: true })
      })
    }
  }

  const groups = categories
    .filter((category) => filter === 'todos' || category === filter)
    .map((category) => ({
      category,
      projects: visibleProjects.filter((project) => project.category === category && !project.featured),
    }))
    .filter((group) => group.projects.length > 0)

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="projetos-title"
          title="Projetos"
          description="Sistemas e sites que desenvolvi para operações e negócios reais."
        />

        {categories.length > 1 && (
          <div role="group" aria-label="Filtrar projetos por categoria" className="mb-8 flex flex-wrap gap-2">
            {(['todos', ...categories] as const).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`min-h-11 rounded-full px-4 text-sm transition-colors ${
                  filter === category ? 'bg-zinc-50 text-ink-950' : 'border border-white/10 text-zinc-300 hover:border-white/25'
                }`}
              >
                {category === 'todos' ? 'Todos' : categoryLabels[category]}
              </button>
            ))}
          </div>
        )}

        <div aria-live="polite" className="space-y-14">
          {featuredProject && (filter === 'todos' || filter === featuredProject.category) && (
            <FeaturedProject project={featuredProject} onOpen={openCase} />
          )}

          {groups.map(({ category, projects }) => (
            <div key={category}>
              <h3 className="mb-6 text-2xl font-semibold sm:text-3xl">{categoryLabels[category]}</h3>
              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                {projects.map((project, index) => (
                  <Reveal as="li" key={project.id} delay={(index % 2) * 75}>
                    <ProjectCard project={project} onOpen={openCase} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <CaseModal project={selected} onClose={closeCase} />
    </section>
  )
}
