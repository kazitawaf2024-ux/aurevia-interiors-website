import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  Camera,
  Globe,
  MapPin,
  Mail,
  Music2,
  Phone,
  MessageCircle,
  Play,
} from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { pageMeta, socialLinks } from '../lib/site'

const socialIcons = {
  Facebook: Globe,
  Instagram: Camera,
  YouTube: Play,
  TikTok: Music2,
}

export const Route = createFileRoute('/contact')({
  component: ContactPage,
  head: () => pageMeta(
    'Contact AUREVIA INTERIORS | Interior Design Consultation in Dhaka',
    'Contact AUREVIA INTERIORS in Motijheel, Dhaka for residential and commercial interior design inquiries and custom quotations.',
    '/contact',
  ),
})

function ContactPage() {
  return (
    <section className="section section-contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow section-eyebrow"><span>05</span> GET IN TOUCH</p>
          <h1>Every great space<br />starts with <em>you.</em></h1>
          <p className="contact-intro">Have a space in mind? We would love to hear about it.</p>
          <div className="contact-details">
            <div className="contact-detail address-detail">
              <MapPin size={19} />
              <div>
                <p className="contact-label">VISIT OUR OFFICE</p>
                <address>3, D.I.T. Avenue, Haque Chamber,<br />2nd Floor, Motijheel, Dhaka-1000,<br />Bangladesh.</address>
                <a className="text-link small-text-link" href="https://www.google.com/maps/search/?api=1&query=3%20D.I.T%20Avenue%20Haque%20Chamber%20Motijheel%20Dhaka%201000%20Bangladesh" target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={13} /></a>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={18} />
              <div><p className="contact-label">GIVE US A CALL</p><a href="tel:+8801986894752">01986894752</a></div>
            </div>
            <div className="contact-detail">
              <MessageCircle size={18} />
              <div><p className="contact-label">WHATSAPP</p><a href="https://wa.me/8801789851118" target="_blank" rel="noopener noreferrer">01789851118</a></div>
            </div>
            <div className="contact-detail">
              <Mail size={18} />
              <div><p className="contact-label">WRITE TO US</p><a href="mailto:Aureviainterior@gmail.com">Aureviainterior@gmail.com</a></div>
            </div>
          </div>
          <div className="contact-socials">
            <p className="contact-label">FOLLOW AUREVIA INTERIORS</p>
            <div className="contact-social-links">
              {socialLinks.map(({ name, href }) => {
                const Icon = socialIcons[name]
                return (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                    <Icon size={17} aria-hidden="true" />
                    <span>{name}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
