'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { PERSONAL, PROJECTS } from '@/lib/constants'
import { ArrowDown, ExternalLink } from 'lucide-react'
import PullQuote from '@/components/ui/PullQuote'

const words = PERSONAL.headline.split(' ')

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  const featuredProject = PROJECTS.find(p => p.tier === 'featured')
  const sidebarProjects = PROJECTS.filter(p => p.tier !== 'featured').slice(0, 3)

  return (
    <section
      id="hero"
      ref={ref}
      className="min-h-screen pt-[140px] md:pt-[160px] pb-16 px-4 md:px-8 lg:px-12 relative"
    >
      {/* Horizontal rule */}
      <div className="h-px bg-rule opacity-20 mb-6" />

      {/* Dateline */}
      <p className="font-mono text-xs text-ink-faint tracking-widest mb-4">
        JAKARTA, INDONESIA — {today}
      </p>

      {/* Main grid: 65% + 35% */}
      <div className="grid grid-cols-1 lg:grid-cols-[65fr_1px_35fr] gap-0 mb-12">
        {/* Left: Lead Story */}
        <div className="pr-0 lg:pr-8">
          {/* Headline */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
            className="mb-4"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] text-ink">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
                    visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
                  }}
                  className="inline-block mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </motion.div>

          {/* Byline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="font-byline text-sm text-ink-faint italic mb-6 tracking-wide"
          >
            By {PERSONAL.name} · {PERSONAL.byline}
          </motion.p>

          {/* Thin rule */}
          <div className="h-px bg-rule opacity-20 mb-6" />

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative mb-3 border border-rule border-opacity-20 overflow-hidden"
            style={{ aspectRatio: '16/7' }}
          >
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80"
              alt="Developer workspace"
              fill
              priority
              className="object-cover transition-all duration-500 hover:sepia-[0.3]"
              sizes="(max-width: 768px) 100vw, 65vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
          </motion.div>
          <p className="font-byline text-xs text-ink-faint italic border-t border-rule border-opacity-20 pt-2 mb-6">
            The modern developer&apos;s workspace — where ideas become products. Jakarta, 2024.
          </p>

          {/* 3-column body text */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="font-body text-sm text-ink-light leading-relaxed"
            >
              {PERSONAL.bio.slice(0, Math.floor(PERSONAL.bio.length / 3))}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="font-body text-sm text-ink-light leading-relaxed"
            >
              {PERSONAL.bio.slice(Math.floor(PERSONAL.bio.length / 3), Math.floor(PERSONAL.bio.length * 2 / 3))}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="font-body text-sm text-ink-light leading-relaxed"
            >
              {PERSONAL.bio.slice(Math.floor(PERSONAL.bio.length * 2 / 3))}
            </motion.p>
          </div>
        </div>

        {/* Column rule */}
        <div className="hidden lg:block w-px bg-rule opacity-20 mx-4" />

        {/* Right: Sidebar */}
        <div className="pl-0 lg:pl-8 mt-8 lg:mt-0">
          <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-4 border-b border-rule border-opacity-20 pb-2">
            Also in this issue
          </p>
          <div className="flex flex-col gap-6">
            {sidebarProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                className="border-b border-rule border-opacity-20 pb-5 last:border-0"
              >
                <span className="font-mono text-[10px] text-accent-red tracking-widest uppercase">
                  {project.category.toUpperCase()} · {project.year}
                </span>
                <h3 className="font-display text-base font-bold text-ink mt-1 leading-tight hover:text-accent-red transition-colors cursor-pointer">
                  {project.title}
                </h3>
                <p className="font-body text-xs text-ink-faint mt-1 leading-relaxed">
                  {project.deck}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.stack.slice(0, 3).map(s => (
                    <span key={s} className="font-mono text-[9px] text-ink-faint border border-rule border-opacity-30 px-1.5 py-0.5">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Featured project teaser */}
          {featuredProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-6 border border-rule border-opacity-30 p-4 bg-paper-dark"
            >
              <p className="font-mono text-[10px] text-accent-red tracking-widest uppercase mb-2">
                ■ FEATURED
              </p>
              <h3 className="font-display text-sm font-bold text-ink leading-tight">
                {featuredProject.title}
              </h3>
              <p className="font-body text-xs text-ink-faint mt-1">{featuredProject.deck}</p>
              <a
                href="#work"
                className="inline-flex items-center gap-1 font-ui text-[10px] font-bold tracking-widest uppercase text-ink mt-3 hover:text-accent-red transition-colors"
              >
                Read more <ExternalLink size={10} />
              </a>
            </motion.div>
          )}
        </div>
      </div>

      {/* Pull Quote */}
      <PullQuote
        quote={PERSONAL.philosophy}
        attribution={`${PERSONAL.name} · ${PERSONAL.byline}`}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="flex justify-center mt-12"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-ink-faint hover:text-ink transition-colors group"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-full border border-rule border-opacity-40 flex items-center justify-center group-hover:border-opacity-80 transition-all"
          >
            <ArrowDown size={14} />
          </motion.div>
          <span className="font-mono text-[9px] tracking-widest">SCROLL</span>
        </a>
      </motion.div>
    </section>
  )
}
