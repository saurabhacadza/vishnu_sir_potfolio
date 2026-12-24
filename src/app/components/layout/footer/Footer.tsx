'use client'

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import './footer.css'

const socialLinks = [
  { label: 'YouTube', href: 'https://www.youtube.com/@VidyaBhumi1', icon: Youtube },
  { label: 'Instagram', href: 'https://www.instagram.com/vishnu_walke_vidyabhumi', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/vishnuswalke', icon: Facebook },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/walkevishnus1711/', icon: Linkedin },
]

const footerGroups = [
  { title: 'Explore', links: [
    { label: 'Home', href: '/' }, { label: 'Courses', href: '/#courses' },
    { label: 'About', href: '/about_us' }, { label: 'Faculty', href: '/#faculty' },
  ] },
  { title: 'For students', links: [
    { label: 'DOST', href: '/dost' }, { label: 'The Thinking Student', href: '/newsletter' },
    { label: 'Testimonials', href: '/testimonials' }, { label: 'Gallery', href: '/galery' },
  ] },
  { title: 'Get in touch', links: [
    { label: 'Contact', href: '/contact' },
    { label: 'Call our team', href: 'tel:+919096139645' },
    { label: 'WhatsApp', href: 'https://wa.me/919096139645' },
  ] },
]

export default function Footer() {
  return (
    <footer className="footer" id="cta">
      <div className="container footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-logo">Vidyabhumi</p>
            <p className="footer-tagline">Transforming Education Through Passion &amp; Innovation</p>
            <div className="footer-social" aria-label="Social media">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </a>
              ))}
              <a href="https://x.com/TheVishnuWalke" aria-label="X" title="X" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                  <path d="M18.901 2H22l-6.77 7.738L23.193 22h-6.236l-4.884-7.436L5.566 22H2.465l7.24-8.275L1.807 2h6.394l4.415 6.741L18.9 2Zm-1.09 18h1.718L7.268 3.895H5.424L17.81 20Z" />
                </svg>
              </a>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className="footer-nav-group" key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((item) => (
                    <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vidyabhumi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
