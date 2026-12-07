export const blogs = [
  {
    slug: 'sun-orientation-indian-hemisphere',
    title: 'Rotation of Sun in Indian Hemisphere & Its Effect on Indian House',
    description:
      'How the sun’s path over India shapes heat, light, and home design—and why east- and north-facing houses are climate science, not superstition.',
    publishedAt: '2026-12-08',
    publishedLabel: 'December 8, 2026',
  },
]

export function getBlogBySlug(slug) {
  return blogs.find((b) => b.slug === slug) ?? null
}
