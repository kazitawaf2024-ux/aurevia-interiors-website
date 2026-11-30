export const site = {
  name: 'AUREVIA INTERIORS',
  role: 'Interior design studio',
  description:
    'AUREVIA INTERIORS — Design Beyond Imagination. Thoughtful residential and commercial interior design in Dhaka, Bangladesh. Simple is the Luxury.',
  summary: 'Thoughtful interiors. Timeless details. Spaces that feel like you.',
}

const siteUrl = 'https://aureviainteriorsbd.com'

export function pageMeta(
  title: string,
  description: string,
  path = '/',
) {
  const fullTitle = `${title} | ${site.name}`
  const canonical = `${siteUrl}${path}`

  return {
    links: [{ rel: 'canonical', href: canonical }],
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
    ],
  }
}
