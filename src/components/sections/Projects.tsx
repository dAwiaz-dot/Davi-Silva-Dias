import { useMemo, useState } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import ProjectCard from '../projects/ProjectCard'
import ProjectModal from '../projects/ProjectModal'
import { categories, clients, visibleProjects, type Category, type Project } from '../../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const [selected, setSelected] = useState<Project | null>(null)

  const counts = useMemo(() => {
    const c: Record<string, number> = { todos: visibleProjects.length }
    visibleProjects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const list = filter === 'todos' ? visibleProjects : visibleProjects.filter((p) => p.category === filter)

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="projetos-title"
          eyebrow="Projetos"
          title={
            <>
              Trabalhos feitos <span className="text-zinc-500">para negócios de verdade.</span>
            </>
          }
          description="Sites, sistemas e ações de marketing que desenvolvi. Clique em um projeto para ver objetivo, funcionalidades e tecnologias."
        />

        {/* Filtros: rolam na horizontal no celular */}
        <Reveal className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2" role="group" aria-label="Filtrar projetos por categoria">
            {categories.filter((c) => c.id === 'todos' || counts[c.id]).map((c) => {
              const active = filter === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-all duration-300 ${
                    active
                      ? 'border-zinc-50 bg-zinc-50 text-ink-950'
                      : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  {c.label}
                  <span className={`font-mono text-[11px] ${active ? 'text-zinc-500' : 'text-zinc-600'}`}>
                    {counts[c.id] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 80}>
              <ProjectCard project={p} onOpen={setSelected} />
            </Reveal>
          ))}

          {/* Card "em breve" — mostra que o portfólio está em crescimento */}
          <Reveal delay={(list.length % 3) * 80}>
            <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 p-8 text-center">
              <span className="grid size-12 place-items-center rounded-full border border-white/10 text-zinc-500">
                <Icon name="plus" />
              </span>
              <p className="mt-4 font-display text-lg text-zinc-200">
                {list.length === 0 ? 'Novos projetos em breve' : 'Mais projetos em breve'}
              </p>
              <p className="mt-2 max-w-60 text-sm">Esta seção é atualizada a cada trabalho entregue.</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 border-t border-white/5 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">Negócios com os quais já trabalhei</p>
          <p className="mt-3 font-display text-lg text-zinc-300 sm:text-xl">
            {clients.map((c, i) => (
              <span key={c}>
                {c}
                {i < clients.length - 1 && <span className="mx-3 text-zinc-700" aria-hidden="true">/</span>}
              </span>
            ))}
          </p>
        </Reveal>

        <DevHint className="mt-8">
          Para adicionar projetos: edite src/data/projects.ts (tem modelos prontos no fim do arquivo).
        </DevHint>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
