import { createFileRoute, Link } from '@tanstack/react-router'
import { blogPosts } from '../../data/blog'
import { MDXProvider } from '@mdx-js/react'
import { Section } from '../../components/section'
import { ReadingProgress } from '../../components/reading-progress'

const mdxModules = import.meta.glob('../../content/*.mdx', { eager: true })

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPostPage,
  errorComponent: BlogPostError,
  notFoundComponent: BlogPostNotFound,
})

function BlogPostError() {
  return (
    <main className="min-h-dvh px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Section>
          <h1 className="font-serif text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.82] tracking-tight text-fg">
            Post failed to load.
          </h1>
          <p className="mt-6 max-w-xl font-mono text-sm text-fg-muted">
            The route resolved, but the article module did not load.
          </p>
        </Section>
      </div>
    </main>
  )
}

function BlogPostNotFound() {
  return (
    <main className="min-h-dvh px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Section>
          <h1 className="font-serif text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.82] tracking-tight text-fg">
            No note at this path.
          </h1>
          <p className="mt-6 max-w-xl font-mono text-sm text-fg-muted">
            The article may have moved, or it was never published.
          </p>
          <Link
            to="/blog"
            className="mt-8 inline-block border border-border px-4 py-3 font-mono text-sm text-fg-muted transition duration-300 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
          >
            ← back to writing
          </Link>
        </Section>
      </div>
    </main>
  )
}

function BlogPostPage() {
  const { slug } = Route.useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  const MDXContent = (mdxModules[`../../content/${slug}.mdx`] as { default: React.ComponentType })
    ?.default

  if (!MDXContent) {
    return <BlogPostNotFound />
  }

  const readTime = post?.wordCount ? `${Math.ceil(post.wordCount / 200)} min` : ''
  const meta = [post?.category, post?.date, readTime].filter(Boolean)
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <main className="min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
      <ReadingProgress />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_14%_12%,oklch(0.3_0.045_210_/_0.22),transparent_32rem),radial-gradient(circle_at_86%_18%,oklch(0.42_0.06_78_/_0.1),transparent_34rem)]" />
      <div className="mx-auto max-w-7xl">
        {post && (
          <Section>
            <div
              className="grid gap-12 lg:grid-cols-[1fr_0.36fr] lg:items-end"
              style={{ '--accent': post.categoryColor } as React.CSSProperties}
            >
              <div>
                <Link
                  to="/blog"
                  className="font-mono text-xs text-fg-subtle underline decoration-border underline-offset-4 transition-colors hover:text-fg"
                >
                  ← writing
                </Link>
                <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs text-fg-subtle">
                  <span className="h-2 w-2 bg-[var(--accent)]" />
                  {meta.map((item, i) => (
                    <span key={item}>
                      {item}
                      {i < meta.length - 1 && <span className="ml-3 text-fg-subtle/40">/</span>}
                    </span>
                  ))}
                </div>
                <h1 className="mt-8 max-w-6xl font-serif text-[clamp(3.8rem,10vw,10.5rem)] font-bold leading-[0.78] tracking-tight text-fg">
                  {post.title}
                </h1>
              </div>

              <aside className="border-l border-border pl-5">
                <p className="max-w-md font-serif text-2xl leading-tight tracking-tight text-fg">
                  {post.teaser}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-px bg-border/70 font-mono">
                  <div className="bg-bg p-4">
                    <div className="text-xl font-semibold text-fg">{post.wordCount}</div>
                    <div className="mt-1 text-[10px] text-fg-subtle">words</div>
                  </div>
                  <div className="bg-bg p-4">
                    <div className="text-xl font-semibold text-fg">{readTime}</div>
                    <div className="mt-1 text-[10px] text-fg-subtle">read</div>
                  </div>
                </div>
              </aside>
            </div>
          </Section>
        )}

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.28fr_1fr]">
          <Section delay={0.08}>
            <aside className="sticky top-28 hidden border-y border-border py-6 lg:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-accent">article</p>
              <div className="mt-8 space-y-4 font-mono text-xs text-fg-subtle">
                {meta.map((item) => (
                  <div key={item} className="border-b border-border/60 pb-4 last:border-b-0">
                    {item}
                  </div>
                ))}
              </div>
            </aside>
          </Section>

          <Section delay={0.12}>
            <article className="max-w-[72ch] font-serif text-[1.18rem] leading-9 text-fg [&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-4 [&>p:first-of-type]:first-letter:mt-2 [&>p:first-of-type]:first-letter:font-serif [&>p:first-of-type]:first-letter:text-7xl [&>p:first-of-type]:first-letter:font-semibold [&>p:first-of-type]:first-letter:leading-none [&>p:first-of-type]:first-letter:text-accent">
              <MDXProvider
                components={{
                  p: (props) => <p className="mb-6 text-fg" {...props} />,
                  h2: (props) => (
                    <h2
                      className="mb-5 mt-16 max-w-2xl font-serif text-5xl font-semibold leading-none tracking-tight text-fg"
                      {...props}
                    />
                  ),
                  h3: (props) => (
                    <h3
                      className="mb-4 mt-10 font-serif text-3xl font-semibold tracking-tight text-fg"
                      {...props}
                    />
                  ),
                  ul: (props) => (
                    <ul className="my-8 space-y-3 border-l border-border pl-6" {...props} />
                  ),
                  li: (props) => <li className="pl-2 text-fg-muted" {...props} />,
                  code: (props) => {
                    const isInline =
                      typeof props.children === 'string' &&
                      !props.children?.toString().includes('\n')
                    if (isInline) {
                      return (
                        <code
                          className="bg-bg-subtle px-1.5 py-0.5 font-mono text-sm text-accent"
                          {...props}
                        />
                      )
                    }
                    return (
                      <div className="group relative my-8 overflow-hidden border border-border">
                        <div className="flex items-center justify-between border-b border-border bg-bg-elevated/50 px-4 py-2">
                          <span className="font-mono text-[10px] text-fg-subtle">code</span>
                          <button
                            onClick={() => {
                              const text = props.children?.toString() || ''
                              navigator.clipboard.writeText(text)
                            }}
                            className="border border-border bg-bg-subtle px-2 py-0.5 font-mono text-[10px] text-fg-subtle opacity-0 transition-opacity hover:text-fg group-hover:opacity-100"
                          >
                            copy
                          </button>
                        </div>
                        <pre className="overflow-x-auto bg-bg-subtle p-4 font-mono text-sm leading-7">
                          <code {...props} />
                        </pre>
                      </div>
                    )
                  },
                  a: (props) => (
                    <a
                      {...props}
                      className="group/a relative inline-block text-accent underline-offset-4"
                    >
                      {props.children}
                      <span className="pointer-events-none absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent/40 transition-transform duration-200 group-hover/a:scale-x-100" />
                    </a>
                  ),
                  blockquote: (props) => (
                    <blockquote
                      className="my-10 border-l-2 border-accent/50 bg-bg-subtle/35 py-5 pl-6 font-serif text-2xl italic leading-9 text-fg-muted"
                      {...props}
                    />
                  ),
                }}
              >
                <MDXContent />
              </MDXProvider>
            </article>
          </Section>
        </div>

        {relatedPosts.length > 0 && (
          <Section delay={0.18} className="mt-24">
            <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.36fr_1fr]">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  keep reading
                </span>
                <h2 className="mt-5 max-w-md font-serif text-[clamp(2.2rem,5vw,5rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                  Other notes from the same desk.
                </h2>
              </div>

              <div className="space-y-px bg-border/70">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    to="/blog/$slug"
                    params={{ slug: related.slug }}
                    className="group block bg-bg p-6 transition duration-300 hover:bg-bg-elevated"
                  >
                    <div className="font-mono text-xs text-fg-subtle">
                      {related.category} / {related.date}
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-fg">
                      {related.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-fg-muted">
                      {related.teaser}
                    </p>
                    <div className="mt-5 font-mono text-xs text-accent transition-transform group-hover:translate-x-1">
                      read →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Section>
        )}
      </div>
    </main>
  )
}
