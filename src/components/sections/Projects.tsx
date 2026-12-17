import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import ProjectCard from '../projects/ProjectCard'
import FeaturedProject from '../projects/FeaturedProject'
import CaseModal from '../projects/CaseModal'
import {
  categoryLabels,
  clients,
  featuredProject,
  gridProjects,
  visibleProjects,
  type Category,
  type Project,
} from '../../data/projects'

const CASE_PREFIX = '#case/'
const fromHash = () =>
  location.hash.startsWith(CASE_PREFIX)
    ? visibleProjects.find((p) => p.id === location.hash.slice(CASE_PREFIX.length)) ?? null
    : null

/** Cada case tem um endereço próprio (#case/id): dá para compartilhar e o "voltar" do celular fecha o case. */
function useCaseRoute() {
  const [selected, setSelected] = useState<Project | null>(null)
  const pushed = useRef(false)

  useEffect(() => {
    setSelected(fromHash()) // link direto #case/id (depois da hidratação, sem divergir do HTML pré-renderizado)
    const onPop = () => setSelected(fromHash())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const open = useCallback((p: Project) => {
    history.pushState(null, '', CASE_PREFIX + p.id)
    pushed.current = true
    setSelected(p)
  }, [])

  const close = useCallback(() => {
    if (!location.hash.startsWith(CASE_PREFIX)) return setSelected(null)
    if (pushed.current) {
      pushed.current = false
      history.back()
    } else {
      history.replaceState(null, '', '#projetos')
      setSelected(null)
    }
  }, [])

  return { selected, open, close }
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const { selected, open, close } = useCaseRoute()

  // Filtros só das categorias que têm projeto na lista
  const filters = useMemo(() => {
    const used = (Object.keys(categoryLabels) as Category[]).filter((c) => gridProjects.some((p) => p.categories.includes(c)))
    return [
      { id: 'todos' as const, label: 'Todos', count: gridProjects.length },
      ...used.map((c) => ({ id: c, label: categoryLabels[c], count: gridProjects.filter((p) => p.categories.includes(c)).length })),
    ]
  }, [])

  const list = filter === 'todos' ? gridProjects : gridProjects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="projetos-title"
          eyebrow="Projetos"
          title={
            <>
              O que já construí, <span className="text-zinc-400">em projetos reais.</span>
            </>
          }
          description="Um sistema em C# em uso numa loja e sites feitos para clientes. Abra um projeto para ver o problema, o que eu fiz e as tecnologias."
        />

        {featuredProject && <FeaturedProject project={featuredProject} onOpen={open} />}

        <div className="mt-20 mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal as="h3" className="text-2xl font-semibold sm:text-3xl">
            Sites para clientes
          </Reveal>
          {false && filters.length > 2 && (
            <Reveal className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <div className="flex w-max gap-2" role="group" aria-label="Filtrar projetos por categoria">
                {filters.map((f) => {
                  const active = filter === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-all duration-300 ${
                        active
                          ? 'border-zinc-50 bg-zinc-50 text-ink-950'
                          : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                      }`}
                    >
                      {f.label}
                      <span className={`font-mono text-[11px] ${active ? 'text-zinc-400' : 'text-zinc-500'}`}>{f.count}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6" aria-live="polite">
          {list.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 90}>
              <ProjectCard project={p} onOpen={open} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 rounded-3xl border border-white/5 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Negócios com os quais já trabalhei</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-display text-lg text-zinc-300 sm:text-xl">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>

        <DevHint className="mt-8">Projetos: edite src/data/projects.ts (modelos prontos no fim do arquivo).</DevHint>
      </div>

      <CaseModal project={selected} onClose={close} />
    </section>
  )
}
