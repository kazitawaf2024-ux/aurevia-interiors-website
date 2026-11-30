import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { pageMeta, site } from '../lib/site'
import { imageUrl, imageSet } from '../lib/portfolio'

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => pageMeta(
    'About AUREVIA INTERIORS | Interior Design Studio in Dhaka',
    'Discover AUREVIA INTERIORS, a Dhaka-based interior design studio creating thoughtful residential and commercial spaces.',
    '/about',
  ),
})

function AboutPage() {
  return (
    <section className="section section-about">
      <div className="container about-grid">
        <div className="about-image-composition">
          <div className="about-image-frame">
            <img
              src={imageUrl('/img/timeless-living.jpg', 1000)}
              srcSet={imageSet('/img/timeless-living.jpg')}
              alt="Timeless interior design inspiration"
              width="1000"
              height="1333"
            />
            <span className="image-label">Design Inspiration</span>
          </div>
          <span className="about-image-note">A QUIETER EXPRESSION OF LUXURY</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow section-eyebrow"><span>01</span> ABOUT AUREVIA</p>
          <h1>Thoughtful spaces.<br /><em>Timeless character.</em></h1>
          <p>Welcome to {site.name}. We believe beautiful interiors should feel naturally yours.</p>
          <p>Based in Dhaka, Bangladesh, AUREVIA INTERIORS focuses on residential and commercial interior design, balancing thoughtful layouts, considered materials and everyday functionality.</p>
          <p>From individual rooms to complete interior solutions, our approach begins with understanding your ideas, requirements and space.</p>
          <div className="about-values">
            <span>Thoughtful design</span>
            <span>Timeless character</span>
            <span>Everyday comfort</span>
          </div>
          <a href="/services" className="text-link">Explore Our Services <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
