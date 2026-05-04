import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react'
import type { Project } from '../data/projects'

interface ProjectDrawerProps {
  project: Project | null
  onClose: () => void
}

const projectKind = (project: Project) => {
  if (project.stack.includes('Whisper') || project.stack.includes('Google Gemini'))
    return 'ai system'
  if (project.stack.includes('PostgreSQL') && project.stack.includes('Redis')) return 'backend'
  if (project.stack.includes('FFT') || project.stack.includes('DSP')) return 'systems'
  if (project.stack.includes('React') || project.stack.includes('Next.js')) return 'interface'
  return 'infrastructure'
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    drawerRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    const handleFocusTrap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keydown', handleFocusTrap)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keydown', handleFocusTrap)
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-bg/82 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            initial={{ x: '100%', opacity: 0.96 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.96 }}
            transition={{ type: 'spring', stiffness: 310, damping: 34 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-dvh w-full flex-col overflow-hidden border-l border-border bg-bg shadow-[0_0_110px_oklch(0.07_0.02_235_/_0.65)] outline-none sm:max-w-2xl lg:max-w-[46rem]"
          >
            <header className="shrink-0 border-b border-border bg-bg-elevated/55">
              <div className="flex items-center justify-between gap-5 px-5 py-4 sm:px-7">
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] text-fg-subtle">project case file</p>
                  <p className="mt-1 truncate font-mono text-xs text-fg-muted">{project.id}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="group flex h-10 w-10 shrink-0 items-center justify-center border border-border text-fg-muted transition duration-200 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <section className="relative px-5 py-7 sm:px-7 sm:py-9">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-5 top-7 w-px sm:left-7"
                  style={{ backgroundColor: project.accent }}
                />
                <div className="pl-5 sm:pl-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] text-fg-subtle">
                    <span className="border border-border px-2 py-1">{projectKind(project)}</span>
                    {project.showcase && (
                      <span className="border border-border px-2 py-1">showcase</span>
                    )}
                    {project.featured && (
                      <span className="border border-border px-2 py-1">featured</span>
                    )}
                  </div>

                  <h2 className="mt-7 max-w-2xl font-serif text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.84] tracking-tight text-fg">
                    {project.title}
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-8 text-fg-muted">
                    {project.description}
                  </p>
                </div>
              </section>

              <section className="grid gap-px bg-border/70 font-mono sm:grid-cols-3">
                <div className="bg-bg p-5">
                  <p className="text-[0.68rem] text-fg-subtle">stack</p>
                  <p className="mt-2 text-lg text-fg">{project.stack.length}</p>
                </div>
                <div className="bg-bg p-5">
                  <p className="text-[0.68rem] text-fg-subtle">lessons</p>
                  <p className="mt-2 text-lg text-fg">{project.lessons.length}</p>
                </div>
                <div className="bg-bg p-5">
                  <p className="text-[0.68rem] text-fg-subtle">surface</p>
                  <p className="mt-2 text-sm text-fg">{project.size}</p>
                </div>
              </section>

              <section className="space-y-10 px-5 py-8 sm:px-7">
                {[
                  ['overview', project.longDescription],
                  ['problem', project.problem],
                  ['solution', project.solution],
                ].map(([label, body]) => (
                  <article key={label} className="grid gap-4 sm:grid-cols-[7rem_1fr]">
                    <h3 className="font-mono text-[0.68rem] text-accent">{label}</h3>
                    <p className="max-w-2xl font-serif text-lg leading-8 text-fg">{body}</p>
                  </article>
                ))}
              </section>

              {project.lessons.length > 0 && (
                <section className="border-y border-border px-5 py-8 sm:px-7">
                  <div className="grid gap-5 sm:grid-cols-[7rem_1fr]">
                    <h3 className="font-mono text-[0.68rem] text-accent">notes</h3>
                    <ol className="space-y-px bg-border/70">
                      {project.lessons.map((lesson, index) => (
                        <li key={lesson} className="grid grid-cols-[3rem_1fr] bg-bg">
                          <span className="border-r border-border p-4 font-mono text-xs text-fg-subtle">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <p className="p-4 text-sm leading-7 text-fg-muted">{lesson}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              )}

              <section className="px-5 py-8 sm:px-7">
                <div className="grid gap-5 sm:grid-cols-[7rem_1fr]">
                  <h3 className="font-mono text-[0.68rem] text-accent">stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-bg-elevated/55 px-2.5 py-1.5 font-mono text-[0.72rem] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <footer className="shrink-0 border-t border-border bg-bg-elevated/65 p-4 sm:px-7">
              <div className="flex flex-col gap-3 sm:flex-row">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex flex-1 items-center justify-between border border-border bg-bg px-4 py-3 font-mono text-sm text-fg-muted transition duration-200 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-accent" />
                      source
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                {project.links.live && project.links.live !== '#' && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex flex-1 items-center justify-between border border-border bg-bg px-4 py-3 font-mono text-sm text-fg-muted transition duration-200 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-accent" />
                      live
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
