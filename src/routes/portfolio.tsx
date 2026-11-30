import { createFileRoute } from '@tanstack/react-router'
import { PortfolioGallery } from '../components/PortfolioGallery'
import { pageMeta } from '../lib/site'

export const Route = createFileRoute('/portfolio')({
  component: PortfolioPage,
  head: () => pageMeta(
    'Interior Design Portfolio & Inspiration | AUREVIA INTERIORS',
    'Explore interior design inspiration for living rooms, bedrooms, kitchens and commercial spaces from AUREVIA INTERIORS in Dhaka.',
    '/portfolio',
  ),
})

function PortfolioPage() {
  return (
    <section className="section section-portfolio">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow"><span>03</span> A WORLD OF POSSIBILITIES</p>
            <h1>Spaces that <em>inspire.</em></h1>
          </div>
          <div className="portfolio-intro">
            <p>Explore ideas, materials and interiors that may inspire your own space.</p>
          </div>
        </div>
        <PortfolioGallery />
      </div>
    </section>
  )
}
