import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { KineticText } from '../components/kinetic-text'
import { AmbientGrid } from '../components/ambient-grid'
import { NoiseTexture } from '../components/noise-texture'
import { ScrollNudge } from '../components/scroll-nudge'
import { Section } from '../components/section'
import { ContactSection } from '../components/contact-section'
import { VelocityText } from '../components/velocity-text'
import { useSearch, type SearchItem } from '../context/search-context'
import { projects } from '../data/projects'
import { libraryItems } from '../data/library'
import { blogPosts } from '../data/blog'
import { easing } from '../utils/easing'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { setItems } = useSearch()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const allItems: SearchItem[] = [
      ...projects.map((p) => ({
        id: p.id,
        type: 'project' as const,
        title: p.title,
        subtitle: p.stack.join(' · '),
        description: p.description,
        url: '/projects',
        tags: p.stack,
        accent: p.accent,
      })),
      ...libraryItems.map((item) => ({
        id: item.id,
        type: item.type as 'book' | 'paper' | 'article',
        title: item.title,
        subtitle: `${item.author} · ${item.year}`,
        description: item.note,
        url: '/library',
        tags: item.tags,
        accent: item.accent,
        scrollToId: `library-${item.id}`,
      })),
      ...blogPosts.map((p) => ({
        id: p.slug,
        type: 'blog' as const,
        title: p.title,
        subtitle: p.category,
        description: p.teaser,
        url: `/blog/${p.slug}`,
        tags: [p.category],
        accent: p.categoryColor,
      })),
    ]
    for (let i = allItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[allItems[i], allItems[j]] = [allItems[j], allItems[i]]
    }
    setItems(allItems)
  }, [setItems])

  const showcaseProjects = projects.filter((p) => p.showcase)
  const leadProject = showcaseProjects[0]
  const supportingProjects = showcaseProjects.slice(1, 4)
  const latestPost = blogPosts[0]
  const readingNow = libraryItems.find((item) => item.status === 'reading') ?? libraryItems[0]

  return (
    <>
      <section className="relative min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
        <AmbientGrid />
        <NoiseTexture />

        <img
          src="/og-image.svg"
          alt="Kiran Rajeev portfolio system map"
          className="pointer-events-none absolute right-[-24rem] top-[-5rem] hidden w-[72rem] max-w-none opacity-[0.16] mix-blend-screen [mask-image:radial-gradient(circle_at_45%_48%,black,transparent_66%)] lg:block"
        />
        <div className="pointer-events-none absolute left-0 top-1/2 hidden h-px w-1/2 bg-gradient-to-r from-transparent via-accent/50 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100dvh-9rem)] w-full max-w-7xl gap-12 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <div className="flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: easing.primary, delay: 0.1 }}
              className="mb-10 flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted"
            >
              <span className="border-l border-accent pl-3 tracking-[0.18em] text-accent">
                software engineer
              </span>
              <span className="text-fg-subtle">distributed systems</span>
              <span className="text-fg-subtle">interfaces</span>
              <span className="text-fg-subtle">applied ai</span>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  ease: easing.primary,
                  delay: 0.2,
                }}
              >
                <VelocityText
                  className="font-serif font-bold tracking-tight text-fg"
                  as="h1"
                  intensity={0.004}
                >
                  <KineticText
                    text="Kiran"
                    className="block whitespace-nowrap text-[clamp(4.5rem,14vw,13rem)] leading-[0.76]"
                  />
                  <KineticText
                    text="Rajeev"
                    className="block whitespace-nowrap text-[clamp(4.5rem,14vw,13rem)] leading-[0.76]"
                  />
                </VelocityText>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: easing.primary, delay: 0.55 }}
                className="mt-10 grid max-w-5xl gap-8 md:grid-cols-[0.78fr_0.42fr]"
              >
                <p className="font-serif text-[clamp(1.7rem,3vw,3.15rem)] leading-[1.03] tracking-tight text-fg">
                  I build systems-minded software with careful interfaces, reliable backends, and
                  enough taste to make the work feel human.
                </p>
                <p className="max-w-sm self-end text-sm leading-7 text-fg-muted">
                  Final-year CS student at Amrita Vishwa Vidyapeetham. Currently looking for
                  engineering internships where reliability, clarity, and shipping matter.
                </p>
              </motion.div>

              <motion.nav
                className="mt-10 flex flex-wrap items-center gap-3 font-mono text-sm"
                initial={{ opacity: 0, y: 18 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: easing.primary, delay: 0.75 }}
                aria-label="Primary homepage links"
              >
                <Link
                  to="/projects"
                  search={{ open: undefined }}
                  className="group inline-flex items-center gap-3 border border-accent/60 bg-accent px-5 py-3 text-bg transition duration-300 hover:-translate-y-0.5 hover:bg-accent-hover active:translate-y-px"
                >
                  <span>selected work</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center border border-border px-5 py-3 text-fg-muted transition duration-300 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
                >
                  about
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center px-2 py-3 text-fg-muted underline decoration-border underline-offset-4 transition-colors hover:text-fg hover:decoration-fg-subtle"
                >
                  writing
                </Link>
                <a
                  href="https://github.com/KiranRajeev-KV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2 py-3 text-fg-muted underline decoration-border underline-offset-4 transition-colors hover:text-fg hover:decoration-fg-subtle"
                >
                  github
                </a>
              </motion.nav>
            </div>
          </div>

          <motion.div
            className="relative bg-bg/45 backdrop-blur-sm lg:mb-7"
            initial={{ opacity: 0, x: 24 }}
            animate={loaded ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: easing.primary, delay: 0.9 }}
          >
            <Link
              to="/projects"
              search={{ open: leadProject?.id }}
              className="group block border border-border bg-bg-subtle/55 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-bg-elevated active:translate-y-0"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                featured build
              </span>
              <h2 className="mt-8 max-w-sm font-serif text-4xl font-semibold leading-none tracking-tight text-fg">
                {leadProject?.title}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-fg-muted">
                {leadProject?.description}
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-border pt-4 font-mono text-xs">
                <span className="text-accent">read case notes</span>
                <span className="text-fg-subtle transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 1.5 }}
        >
          <ScrollNudge />
        </motion.div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.55fr_1fr]">
          <Section>
            <div className="sticky top-28">
              <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                what I make
              </span>
              <h2 className="mt-5 max-w-xl font-serif text-[clamp(2.6rem,6vw,6.5rem)] font-semibold leading-[0.85] tracking-tight text-fg">
                Work that survives contact with users.
              </h2>
              <p className="mt-7 max-w-md text-base leading-8 text-fg-muted">
                I gravitate toward projects where correctness matters: queues that cannot drop mail,
                locks that prevent double allocation, and interfaces that explain system state
                without getting loud.
              </p>
            </div>
          </Section>

          <div className="space-y-px bg-border/70">
            {showcaseProjects.map((project, index) => (
              <Section key={project.id} delay={0.08 + index * 0.05}>
                <Link
                  to="/projects"
                  search={{ open: project.id }}
                  className="group grid gap-8 bg-bg px-6 py-8 transition duration-300 hover:bg-bg-elevated md:grid-cols-[0.24fr_1fr] md:px-8"
                  style={{ '--accent': project.accent } as React.CSSProperties}
                >
                  <div className="font-mono text-xs text-fg-subtle">
                    <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
                    <div className="mt-5 h-px w-10 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <h3 className="max-w-xl font-serif text-4xl font-semibold leading-none tracking-tight text-fg">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-fg-subtle transition-transform group-hover:translate-x-1">
                        open →
                      </span>
                    </div>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-fg-muted">
                      {project.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="border border-border/80 px-2.5 py-1 font-mono text-[11px] text-fg-subtle transition-colors group-hover:border-[var(--accent)]/50 group-hover:text-fg-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Section>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Section>
            <div className="grid gap-10 border-y border-border py-12 lg:grid-cols-[0.8fr_1fr] lg:items-start">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  operating principles
                </span>
                <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.2rem,5vw,5.5rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                  I like boring foundations and expressive edges.
                </h2>
              </div>

              <div className="grid gap-px bg-border/70 md:grid-cols-2">
                {[
                  {
                    label: '01',
                    title: 'Make failure visible',
                    desc: 'Retries, queues, metrics, and tests are part of the product, not cleanup after the product.',
                  },
                  {
                    label: '02',
                    title: 'Keep the interface honest',
                    desc: 'The UI should show what the system knows, what it is waiting on, and what the user can safely do next.',
                  },
                  {
                    label: '03',
                    title: 'Own the tradeoff',
                    desc: 'I would rather document a constraint clearly than hide it behind optimistic copy.',
                  },
                  {
                    label: '04',
                    title: 'Ship small, learn fast',
                    desc: 'The best architecture is usually discovered by putting a narrow version in front of real use.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group bg-bg p-6 transition duration-300 hover:bg-bg-elevated"
                  >
                    <span className="font-mono text-[10px] tracking-[0.18em] text-fg-subtle">
                      {item.label}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-fg-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.72fr]">
          <Section>
            <Link
              to={latestPost ? '/blog/$slug' : '/blog'}
              params={latestPost ? { slug: latestPost.slug } : undefined}
              className="group block min-h-full border border-border bg-bg-subtle/40 p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-bg-elevated active:translate-y-0"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                latest note
              </span>
              <h2 className="mt-12 max-w-2xl font-serif text-[clamp(2.4rem,5vw,5.8rem)] font-semibold leading-[0.88] tracking-tight text-fg">
                {latestPost?.title ?? 'Writing'}
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-fg-muted">
                {latestPost?.teaser ??
                  'Notes on software, systems, design, and the parts that are harder than they look.'}
              </p>
              <div className="mt-12 flex items-center justify-between border-t border-border pt-5 font-mono text-xs">
                <span className="text-fg-subtle">{latestPost?.date ?? 'notes'}</span>
                <span className="text-accent transition-transform group-hover:translate-x-1">
                  read →
                </span>
              </div>
            </Link>
          </Section>

          <Section delay={0.12}>
            <div className="space-y-px bg-border/70">
              <Link
                to="/library"
                search={{}}
                hash={`library-${readingNow.id}`}
                className="group block bg-bg p-7 transition duration-300 hover:bg-bg-elevated"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  reading now
                </span>
                <h3 className="mt-8 font-serif text-3xl font-semibold leading-none tracking-tight text-fg">
                  {readingNow.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-fg-muted">{readingNow.note}</p>
                <div className="mt-7 font-mono text-xs text-accent transition-transform group-hover:translate-x-1">
                  open library →
                </div>
              </Link>

              <Link
                to="/projects"
                search={{ open: undefined }}
                className="group block bg-bg p-7 transition duration-300 hover:bg-bg-elevated"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  more work
                </span>
                <div className="mt-8 grid gap-4">
                  {supportingProjects.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between gap-5 border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="font-serif text-xl text-fg">{project.title}</span>
                      <span className="font-mono text-xs text-fg-subtle">{project.stack[0]}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-7 font-mono text-xs text-accent transition-transform group-hover:translate-x-1">
                  view project archive →
                </div>
              </Link>
            </div>
          </Section>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
