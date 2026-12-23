import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { NotFoundPage } from '../components/NotFoundPage'
import { site, socialLinks } from '../lib/site'

import '../styles.css'

const siteUrl = 'https://aureviainteriorsbd.com'
const logoUrl = `${siteUrl}/img/aurevia-logo.png`

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteUrl}/#business`,
  name: 'AUREVIA INTERIORS',
  url: `${siteUrl}/`,
  logo: logoUrl,
  image: logoUrl,
  description: site.description,
  telephone: '+8801986894752',
  email: 'Aureviainterior@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      '3, D.I.T. Avenue, Haque Chamber, 2nd Floor, Motijheel',
    addressLocality: 'Dhaka',
    addressRegion: 'Dhaka Division',
    postalCode: '1000',
    addressCountry: 'BD',
  },
  areaServed: [
    {
      '@type': 'City',
      name: 'Dhaka',
    },
    {
      '@type': 'Country',
      name: 'Bangladesh',
    },
  ],
  sameAs: socialLinks.map(({ href }) => href),
  knowsAbout: [
    'Residential Interior Design',
    'Living Room Interior Design',
    'Bedroom Interior Design',
    'Kitchen Interior Design',
    'Wardrobe Design',
    'False Ceiling Design',
    'TV Unit and Wall Paneling',
    'Turnkey Interior Solutions',
    'Restaurant Decoration',
    'Showroom and Cafe Decoration',
    'Commercial Interior Design',
  ],
}

export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  head: () => ({
    links: [
{ rel: 'icon', type: 'image/png', href: '/img/aurevia-logo.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;500;600&display=swap',
      },
    ],
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { title: site.name },
      {
        name: 'description',
        content: site.description,
      },
      {
        property: 'og:title',
        content: site.name,
      },
      {
        property: 'og:description',
        content: site.description,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:url',
        content: `${siteUrl}/`,
      },
      {
        property: 'og:image',
        content: logoUrl,
      },
      {
        property: 'og:locale',
        content: 'en_BD',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:image',
        content: logoUrl,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-JS9NN2YNSV"></script>
        <script dangerouslySetInnerHTML={{__html: "window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-JS9NN2YNSV');"}} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
