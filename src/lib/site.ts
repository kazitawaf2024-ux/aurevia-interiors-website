export const site = {
  name: 'AUREVIA INTERIORS',
  role: 'Interior design studio',
  description:
    'AUREVIA INTERIORS — Design Beyond Imagination. Thoughtful residential and commercial interior design in Dhaka, Bangladesh. Simple is the Luxury.',
  summary: 'Thoughtful interiors. Timeless details. Spaces that feel like you.',
}

export const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1CN33HBp7M/',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/aureviainteriors2026?lqvp=MWU4MHQwZXM4b3Z3eA==',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@aureviainteriors?si=5WP6zbrKjutPL9fR',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@aurevia.interiors6?_r=1&_t=ZS-9CTMtSzlhie',
  },
] as const

const siteUrl = 'https://aureviainteriorsbd.com'
const socialPreviewImage = `${siteUrl}/img/aurevia-logo.png`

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
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: socialPreviewImage },
      { property: 'og:image:alt', content: `${site.name} — Design Beyond Imagination` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: socialPreviewImage },
      { name: 'twitter:image:alt', content: `${site.name} — Design Beyond Imagination` },
    ],
  }
}
