'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'
import { Menu, X, Sun, Moon } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

interface NavbarProps {
  darkMode: boolean
  toggleDark: () => void
}

export default function Navbar({ darkMode, toggleDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  const mastheadOpacity = useTransform(scrollY, [0, 80], [1, 0])
  const slimOpacity = useTransform(scrollY, [60, 100], [0, 1])

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setScrolled(v > 80))
    return unsub
  }, [scrollY])

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-rule border-opacity-20">
        {/* Full Masthead */}
        <motion.div
          style={{ opacity: mastheadOpacity }}
          className={`overflow-hidden transition-all duration-300 ${scrolled ? 'max-h-0 py-0' : 'max-h-[200px]'}`}
        >
          {/* Triple rule */}
          <div className="px-6 pt-3">
            <div className="h-[3px] bg-ink w-full" />
            <div className="h-[1px] bg-ink w-full mt-[3px]" />
            <div className="h-[1px] bg-ink w-full mt-[2px]" />
          </div>

          <div className="flex items-start justify-between px-6 py-2">
            <div className="font-mono text-[10px] text-ink-faint tracking-wider pt-1">
              {today}
            </div>
            <div className="text-center flex-1 px-4">
              <h1 className="font-display text-4xl md:text-6xl font-black tracking-tight text-ink leading-none">
                {PERSONAL.name}
              </h1>
              <p className="font-byline text-sm text-ink-light mt-1 italic">
                &ldquo;{PERSONAL.tagline}&rdquo;
              </p>
            </div>
            <div className="font-mono text-[10px] text-ink-faint tracking-wider pt-1 text-right">
              VOL. I, NO. 1<br />EST. {PERSONAL.established}
            </div>
          </div>

          {/* Nav row */}
          <div className="border-t border-b border-rule border-opacity-30 px-6 py-2 flex items-center justify-between">
            <nav className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-ui text-xs font-semibold tracking-widest uppercase text-ink-light hover:text-ink transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleDark}
                className="text-ink-faint hover:text-ink transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Slim Nav */}
        <motion.div
          style={{ opacity: slimOpacity }}
          className={`transition-all duration-300 ${scrolled ? 'flex' : 'hidden'} items-center justify-between px-6 py-3`}
        >
          <a href="#" className="font-display text-xl font-black text-ink">
            {PERSONAL.name}
          </a>
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-ui text-xs font-semibold tracking-widest uppercase text-ink-light hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleDark}
              className="text-ink-faint hover:text-ink transition-colors ml-2"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
          <button
            className="md:hidden font-ui text-xs font-bold tracking-widest uppercase text-ink flex items-center gap-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            {menuOpen ? 'CLOSE' : '≡ SECTIONS'}
          </button>
        </motion.div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-paper pt-20 px-6"
          >
            <div className="border-t border-b border-rule border-opacity-30 py-8">
              <p className="font-mono text-xs text-ink-faint tracking-widest mb-6">■ SECTIONS</p>
              <nav className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-3xl font-bold text-ink hover:text-accent-red transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="font-mono text-xs text-ink-faint">{today}</p>
              <button
                onClick={toggleDark}
                className="font-ui text-xs font-bold tracking-widest uppercase text-ink flex items-center gap-2"
              >
                {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                {darkMode ? 'LIGHT MODE' : 'DARK MODE'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
