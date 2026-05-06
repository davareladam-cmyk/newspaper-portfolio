'use client'

import { PERSONAL } from '@/lib/constants'
import { Github, Linkedin, Twitter } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-paper border-t-4 border-ink">
      {/* Thick top rule */}
      <div className="h-px bg-rule opacity-20 mt-1" />

      {/* Main footer content */}
      <div className="px-4 md:px-8 lg:px-12 py-12">
        {/* Centered masthead */}
        <div className="text-center mb-10 pb-8 border-b border-rule border-opacity-20">
          <h2 className="font-display text-4xl md:text-5xl font-black text-ink">
            {PERSONAL.name}
          </h2>
          <p className="font-byline text-sm text-ink-faint italic mt-2">
            &ldquo;{PERSONAL.tagline}&rdquo;
          </p>
        </div>

        {/* Three-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* About blurb */}
          <div>
            <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-3 border-b border-rule border-opacity-20 pb-2">
              ■ ABOUT
            </p>
            <p className="font-body text-xs text-ink-faint leading-relaxed">
              Full Stack Developer & Creative Technologist based in {PERSONAL.location}. Building digital experiences since {PERSONAL.established}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-3 border-b border-rule border-opacity-20 pb-2">
              ■ SECTIONS
            </p>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-ui text-xs font-semibold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Legal / Social */}
          <div>
            <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-3 border-b border-rule border-opacity-20 pb-2">
              ■ CONNECT
            </p>
            <div className="flex flex-col gap-2 mb-4">
              <a href={PERSONAL.social.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-ui text-xs font-semibold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors">
                <Github size={12} /> GitHub
              </a>
              <a href={PERSONAL.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-ui text-xs font-semibold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors">
                <Linkedin size={12} /> LinkedIn
              </a>
              <a href={PERSONAL.social.twitter} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-ui text-xs font-semibold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors">
                <Twitter size={12} /> Twitter
              </a>
            </div>
            <a href={`mailto:${PERSONAL.email}`}
              className="font-body text-xs text-ink-faint hover:text-ink transition-colors">
              {PERSONAL.email}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-rule border-opacity-20 px-4 md:px-8 lg:px-12 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-5xl mx-auto">
          <p className="font-mono text-[10px] text-ink-faint tracking-widest">
            © {year} {PERSONAL.name}. All Rights Reserved. · Vol. I · Est. {PERSONAL.established}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-accent-red tracking-widest font-bold"
              style={{ transform: 'rotate(-2deg)', display: 'inline-block' }}>
              LATE EDITION
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
