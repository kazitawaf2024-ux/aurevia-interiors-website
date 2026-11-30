import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../lib/services'
import { pageMeta } from '../lib/site'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
  head: () => pageMeta(
    'Interior Design Services in Dhaka, Bangladesh',
    'Explore AUREVIA INTERIORS services including residential, living room, bedroom, kitchen, wardrobe, false ceiling and commercial interior design in Dhaka.',
    '/services',
  ),
})

function ServicesPage() {
  return (
    <section className="section section-services">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow"><span>02</span> WHAT WE DO</p>
            <h1>Your space.<br /><em>Our considered touch.</em></h1>
          </div>
          <p className="section-intro">
            Interior design solutions for residential and commercial spaces in Dhaka, Bangladesh.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <details className="service-item" key={service.name}>
              <summary>
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                <h2>{service.name}</h2>
                <span className="service-plus" aria-hidden="true">+</span>
              </summary>
              <div className="service-detail">
                <p>{service.detail}</p>
                <a className="text-link" href="/contact">
                  Request a Consultation <ArrowUpRight size={14} />
                </a>
              </div>
            </details>
          ))}
        </div>
        <div className="services-footnote">
          <p>Every space starts with a conversation.</p>
          <a href="/contact" className="text-link">Discuss Your Project <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
