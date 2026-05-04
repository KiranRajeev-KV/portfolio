export interface BlogPost {
  slug: string
  title: string
  date: string
  category: string
  categoryColor: string
  teaser: string
  featured: boolean
  wordCount: number
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-this-portfolio',
    title: 'Building this portfolio',
    date: '2026-04-02',
    category: 'Web',
    categoryColor: 'oklch(0.72 0.12 78)',
    teaser:
      'What happens when you finally run out of excuses. Built from scratch in a week, dark-only, terminal-meets-editorial.',
    featured: true,
    wordCount: 713,
  },
]
