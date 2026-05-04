import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { blogPosts } from '../../data/blog'
import { Section } from '../../components/section'
import { useSearch, type SearchItem } from '../../context/search-context'
import { SearchTrigger } from '../../components/search-trigger'
import { VelocityText } from '../../components/velocity-text'
import { easing } from '../../utils/easing'

function formatReadTime(wordCount: number): string {
  if (wordCount <= 0) return ''
  const minutes = Math.ceil(wordCount / 200)
  return `${minutes} min`
}

export const Route = createFileRoute('/blog/')({
  component: BlogPage,
})

function BlogPage() {
  const featured = blogPosts.find((p: { featured: boolean }) => p.featured)
  const rest = blogPosts.filter((p: { featured: boolean }) => !p.featured)
  const { setItems } = useSearch()
  const [loaded, setLoaded] = useState(false)
  const totalWords = blogPosts.reduce((sum, post) => sum + post.wordCount, 0)
  const categories = [...new Set(blogPosts.map((post) => post.category))]

  useEffect(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const searchItems: SearchItem[] = blogPosts.map((p) => ({
      id: p.slug,
      type: 'blog',
      title: p.title,
      subtitle: p.category,
      description: p.teaser,
      url: `/blog/${p.slug}`,
      tags: [p.category],
      accent: p.categoryColor,
    }))
    setItems(searchItems)
  }, [setItems])

  const featuredReadTime = featured ? formatReadTime(featured.wordCount) : ''
  const featuredMeta = [featured?.category, featured?.date, featuredReadTime].filter(Boolean)

  return (
    <main className="min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_14%_12%,oklch(0.3_0.045_210_/_0.22),transparent_32rem),radial-gradient(circle_at_86%_18%,oklch(0.42_0.06_78_/_0.1),transparent_34rem)]" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary }}
          className="grid gap-12 lg:grid-cols-[1fr_0.4fr] lg:items-end"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent">field notes</span>
            <VelocityText as="h1" intensity={0.003}>
              <h1 className="mt-6 max-w-5xl font-serif text-[clamp(4.4rem,13vw,12.5rem)] font-bold leading-[0.76] tracking-tight text-fg">
                Writing
              </h1>
            </VelocityText>
          </div>

          <div className="border-l border-border pl-5">
            <p className="max-w-md font-serif text-2xl leading-tight tracking-tight text-fg">
              Notes from building, breaking, and rebuilding software.
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-fg-muted">
              Short essays on systems, design, and the unglamorous parts of getting a project to
              behave.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <SearchTrigger />
              <span className="font-mono text-xs text-fg-subtle">search writing</span>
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
            <aside className="sticky top-28 space-y-px bg-border/70">
              <div className="bg-bg-subtle/55 p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  archive state
                </span>
                <p className="mt-8 max-w-sm font-serif text-4xl font-semibold leading-none tracking-tight text-fg">
                  One published note.
                </p>
                <p className="mt-5 text-sm leading-7 text-fg-muted">
                  This page is a small record of what I have written publicly so far. Each entry
                  should earn its place before it shows up here.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-px font-mono">
                {[
                  [blogPosts.length, 'posts'],
                  [categories.length, 'topics'],
                  [totalWords, 'words'],
                ].map(([value, label]) => (
                  <div key={label} className="bg-bg p-4">
                    <div className="text-xl font-semibold text-fg">{value}</div>
                    <div className="mt-1 text-[10px] text-fg-subtle">{label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </Section>

          <div>
            {featured && (
              <Section>
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  className="group block border-y border-border py-10 transition duration-300 hover:border-accent/50"
                  style={{ '--accent': featured.categoryColor } as React.CSSProperties}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-subtle">
                    <span className="h-2 w-2 bg-[var(--accent)]" />
                    {featuredMeta.map((item, i) => (
                      <span key={item}>
                        {item}
                        {i < featuredMeta.length - 1 && (
                          <span className="ml-3 text-fg-subtle/40">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-10 max-w-4xl font-serif text-[clamp(2.8rem,7vw,7rem)] font-semibold leading-[0.86] tracking-tight text-fg transition-colors group-hover:text-fg-muted">
                    {featured.title}
                  </h2>
                  <p className="mt-7 max-w-2xl text-base leading-8 text-fg-muted">
                    {featured.teaser}
                  </p>
                </Link>
              </Section>
            )}

            {rest.length > 0 && (
              <Section delay={0.12} className="mt-16">
                <div className="space-y-px bg-border/70">
                  {rest.map((post, index) => {
                    const readTime = formatReadTime(post.wordCount)
                    const meta = [post.category, post.date, readTime].filter(Boolean)
                    return (
                      <Link
                        key={post.slug}
                        to="/blog/$slug"
                        params={{ slug: post.slug }}
                        className="group grid gap-8 bg-bg px-6 py-8 transition duration-300 hover:bg-bg-elevated md:grid-cols-[0.18fr_1fr]"
                        style={{ '--accent': post.categoryColor } as React.CSSProperties}
                      >
                        <div className="font-mono text-xs text-fg-subtle">
                          <span className="text-accent">{String(index + 2).padStart(2, '0')}</span>
                          <div className="mt-5 h-px w-10 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
                        </div>
                        <div>
                          <div className="flex flex-wrap gap-3 font-mono text-xs text-fg-subtle">
                            {meta.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                          <h3 className="mt-5 font-serif text-4xl font-semibold leading-none tracking-tight text-fg">
                            {post.title}
                          </h3>
                          <p className="mt-4 max-w-2xl text-sm leading-7 text-fg-muted">
                            {post.teaser}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </Section>
            )}
          </div>
        </motion.div>

        {blogPosts.length === 0 && (
          <Section className="mt-20">
            <div className="border border-border bg-bg-subtle/40 p-8">
              <h2 className="font-serif text-4xl font-semibold tracking-tight text-fg">
                No writing yet.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-fg-muted">
                When a note is worth publishing, it will appear here with the same care as the rest
                of the site.
              </p>
            </div>
          </Section>
        )}
      </div>
    </main>
  )
}
