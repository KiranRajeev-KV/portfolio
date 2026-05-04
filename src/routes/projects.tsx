import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { projects, abandonedProjects } from '../data/projects'
import { Section } from '../components/section'
import { ProjectDrawer } from '../components/project-drawer'
import { useSearch, type SearchItem } from '../context/search-context'
import { SearchTrigger } from '../components/search-trigger'
import { VelocityText } from '../components/velocity-text'
import type { Project as ProjectType } from '../data/projects'
import { easing } from '../utils/easing'

export const Route = createFileRoute('/projects')({
  validateSearch: (search: Record<string, unknown>) => ({
    open: search.open as string | undefined,
  }),
  component: ProjectsPage,
})

function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null)
  const { setItems } = useSearch()
  const { open } = Route.useSearch()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (open) {
      const project = projects.find((p) => p.id === open)
      if (project) setSelectedProject(project)
    }
  }, [open])

  useEffect(() => {
    const searchItems: SearchItem[] = projects.map((p) => ({
      id: p.id,
      type: 'project',
      title: p.title,
      subtitle: p.description,
      description: p.description,
      url: '/projects',
      tags: [p.title.toLowerCase()],
      accent: p.accent,
    }))
    setItems(searchItems)
  }, [setItems])

  const featuredProjects = projects.filter((p) => p.featured)
  const showcaseProjects = projects.filter((p) => p.showcase)
  const leadProject = showcaseProjects[0] ?? featuredProjects[0] ?? projects[0]
  const archiveProjects = projects.filter((p) => p.id !== leadProject?.id)
  const stackCount = new Set(projects.flatMap((p) => p.stack)).size
  const projectKind = (project: ProjectType) => {
    if (project.stack.includes('Whisper') || project.stack.includes('Google Gemini'))
      return 'ai systems'
    if (project.stack.includes('PostgreSQL') && project.stack.includes('Redis')) return 'backend'
    if (project.stack.includes('FFT') || project.stack.includes('DSP')) return 'systems'
    if (project.stack.includes('React') || project.stack.includes('Next.js')) return 'interface'
    return 'infrastructure'
  }

  return (
    <main className="min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,oklch(0.3_0.045_210_/_0.24),transparent_32rem),radial-gradient(circle_at_82%_24%,oklch(0.42_0.06_78_/_0.1),transparent_34rem)]" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary }}
          className="grid gap-12 lg:grid-cols-[1fr_0.4fr] lg:items-end"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
              project archive
            </span>
            <VelocityText as="h1" intensity={0.003}>
              <h1 className="mt-6 max-w-5xl font-serif text-[clamp(4.2rem,13vw,12.5rem)] font-bold leading-[0.76] tracking-tight text-fg">
                Projects
              </h1>
            </VelocityText>
          </div>

          <div className="border-l border-border pl-5">
            <p className="max-w-md font-serif text-2xl leading-tight tracking-tight text-fg">
              Built to learn what abstractions hide.
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-fg-muted">
              Backends, research tools, storage engines, realtime interfaces, and the occasional
              unfinished idea that still taught something useful.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <SearchTrigger />
              <span className="font-mono text-xs text-fg-subtle">search projects</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.15 }}
          className="mt-20 grid gap-12 lg:grid-cols-[0.42fr_1fr]"
        >
          <Section>
            <div className="sticky top-28 space-y-px bg-border/70">
              <button
                type="button"
                onClick={() => setSelectedProject(leadProject)}
                className="group block w-full bg-bg-subtle/55 p-6 text-left transition duration-300 hover:bg-bg-elevated active:translate-y-px"
                style={{ '--accent': leadProject?.accent } as React.CSSProperties}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  lead case
                </span>
                <div className="mt-9 h-px w-16 bg-[var(--accent)] transition-all duration-300 group-hover:w-28" />
                <h2 className="mt-7 max-w-sm font-serif text-[clamp(2.4rem,5vw,5.2rem)] font-semibold leading-[0.88] tracking-tight text-fg">
                  {leadProject?.title}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-fg-muted">
                  {leadProject?.description}
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-border pt-5 font-mono text-xs">
                  <span className="text-accent">open details</span>
                  <span className="text-fg-subtle transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </button>

              <div className="grid grid-cols-3 gap-px font-mono">
                {[
                  [projects.length, 'projects'],
                  [showcaseProjects.length, 'showcased'],
                  [stackCount, 'tools'],
                ].map(([value, label]) => (
                  <div key={label} className="bg-bg p-4">
                    <div className="text-xl font-semibold text-fg">{value}</div>
                    <div className="mt-1 text-[10px] text-fg-subtle">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <div className="space-y-px bg-border/70">
            {archiveProjects.map((project, index) => (
              <Section key={project.id} delay={0.06 + index * 0.035}>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group grid w-full gap-8 bg-bg px-6 py-8 text-left transition duration-300 hover:bg-bg-elevated active:translate-y-px md:grid-cols-[0.16fr_1fr]"
                  style={{ '--accent': project.accent } as React.CSSProperties}
                >
                  <div className="font-mono text-xs text-fg-subtle">
                    <span className="text-accent">{String(index + 2).padStart(2, '0')}</span>
                    <div className="mt-5 h-px w-10 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <div>
                        <div className="mb-5 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.16em]">
                          <span className="border border-[var(--accent)]/45 px-2.5 py-1 text-accent">
                            {projectKind(project)}
                          </span>
                          {project.showcase && (
                            <span className="border border-border/80 px-2.5 py-1 text-fg-subtle">
                              showcased
                            </span>
                          )}
                          {project.featured && (
                            <span className="border border-border/80 px-2.5 py-1 text-fg-subtle">
                              featured
                            </span>
                          )}
                        </div>
                        <h3 className="max-w-2xl font-serif text-[clamp(2rem,4vw,4.5rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                          {project.title}
                        </h3>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-fg-muted">
                          {project.description}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-fg-subtle transition-transform group-hover:translate-x-1">
                        details →
                      </span>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="border border-border/80 px-2.5 py-1 font-mono text-[11px] text-fg-subtle transition-colors group-hover:border-[var(--accent)]/50 group-hover:text-fg-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </Section>
            ))}
          </div>
        </motion.div>

        {abandonedProjects.length > 0 && (
          <motion.div
            className="mt-24"
            initial={{ opacity: 0, y: 24 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easing.primary, delay: 0.3 }}
          >
            <Section delay={0.3}>
              <div className="grid gap-10 border-y border-border py-12 lg:grid-cols-[0.48fr_1fr]">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    unfinished
                  </span>
                  <h2 className="mt-5 max-w-md font-serif text-[clamp(2.4rem,5vw,5.4rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                    Work that did not ship still left residue.
                  </h2>
                  <p className="mt-6 max-w-md text-sm leading-7 text-fg-muted">
                    I keep these visible because abandoned scope is often a better teacher than a
                    tidy launch.
                  </p>
                </div>

                <div className="space-y-px bg-border/70">
                  {abandonedProjects.map((p) => (
                    <article key={p.title} className="bg-bg p-6">
                      <h3 className="font-serif text-3xl font-semibold tracking-tight text-fg">
                        {p.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-fg-muted">{p.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-fg-subtle">
                        {p.stack.map((tech) => (
                          <span key={tech} className="border border-border/80 px-2.5 py-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Section>
          </motion.div>
        )}
      </div>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  )
}
