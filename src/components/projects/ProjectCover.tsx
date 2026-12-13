import type { Project } from '../../data/projects'

const catLabel: Record<Project['category'], string> = {
  sites: 'Site',
  programacao: 'Programação',
  marketing: 'Marketing',
  conteudo: 'Conteúdo Digital',
  outros: 'Projeto',
}

/** Imagem do projeto; sem imagem, gera uma capa limpa com o nome. */
export default function ProjectCover({ project, className = '', bare = false }: { project: Project; className?: string; bare?: boolean }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Tela do projeto ${project.title}`}
        loading="lazy"
        decoding="async"
        width={1200}
        height={750}
        className={`size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${className}`}
      />
    )
  }
  const [main, sub] = project.title.split(' — ')
  return (
    <div
      aria-hidden="true"
      className={`relative flex size-full flex-col justify-end overflow-hidden bg-gradient-to-br from-ink-700 via-ink-800 to-ink-950 p-6 ${className}`}
    >
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-10 -top-10 size-48 rounded-full bg-accent/10 blur-3xl transition-opacity duration-700 group-hover:opacity-150" />
      {!bare && (<>
      <span className="relative font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">{catLabel[project.category]}</span>
      <span className="relative mt-2 font-display text-3xl font-semibold text-zinc-200">{main}</span>
      {sub && <span className="relative mt-1 text-sm text-zinc-500">{sub}</span>}
      </>)}
    </div>
  )
}
