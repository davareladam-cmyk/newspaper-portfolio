'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { PROJECTS } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'
import { ExternalLink, Github } from 'lucide-react'

type Category = 'all' | 'web' | 'mobile' | 'design'
const FILTERS: { label: string; value: Category }[] = [
  { label: 'ALL', value: 'all' },
  { label: 'WEB', value: 'web' },
  { label: 'MOBILE', value: 'mobile' },
  { label: 'DESIGN', value: 'design' },
]

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeFilter, setActiveFilter] = useState<Category>('all')

  const filtered = PROJECTS.filter(p =>
    activeFilter === 'all' ? true : p.category === activeFilter
  )

  const featured = filtered.find(p => p.tier === 'featured')
  const secondary = filtered.filter(p => p.tier === 'secondary')
  const briefs = filtered.filter(p => p.tier === 'brief')

  return (
    <section id="work" ref={ref} className="py-20 px-4 md:px-8 lg:px-12 bg-paper-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <SectionFlag>Featured Stories</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-4" />
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink">
            SELECTED WORKS
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center gap-0 mb-10 border-b border-rule border-opacity-20"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`relative font-ui text-xs font-bold tracking-widest px-5 py-3 transition-colors duration-200 ${
                activeFilter === filter.value
                  ? 'text-paper bg-ink'
                  : 'text-ink-faint hover:text-ink'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Featured project */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0 mb-12 border border-rule border-opacity-20 overflow-hidden group"
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ minHeight: '300px' }}>
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:sepia-[0.1]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/10" />
                </div>

                {/* Column rule */}
                <div className="hidden lg:block w-px bg-rule opacity-20" />

                {/* Content */}
                <div className="p-6 lg:p-8 flex flex-col justify-between bg-paper">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-[10px] text-accent-red tracking-widest uppercase">
                        {featured.category.toUpperCase()}
                      </span>
                      <span className="text-ink-faint">·</span>
                      <span className="font-mono text-[10px] text-ink-faint">{featured.year}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-black text-ink leading-tight mb-2 group-hover:text-accent-red transition-colors">
                      {featured.title}
                    </h3>
                    <p className="font-byline text-base text-ink-light italic mb-4">{featured.deck}</p>
                    <div className="h-px bg-rule opacity-20 mb-4" />
                    <p className="font-body text-sm text-ink-light leading-relaxed">{featured.body}</p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
                      {featured.stack.map(s => (
                        <span key={s} className="font-mono text-[10px] text-ink-faint border border-rule border-opacity-30 px-2 py-1">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <a
                        href={featured.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-ui text-xs font-bold tracking-widest uppercase bg-ink text-paper px-4 py-2 hover:bg-ink-light transition-colors"
                      >
                        <ExternalLink size={12} /> Live Site
                      </a>
                      <a
                        href={featured.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-ui text-xs font-bold tracking-widest uppercase border border-ink text-ink px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
                      >
                        <Github size={12} /> Source
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Secondary projects */}
            {secondary.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {secondary.map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="border border-rule border-opacity-20 overflow-hidden group hover:-translate-y-1 transition-transform duration-200"
                  >
                    {project.image && (
                      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-all duration-500 group-hover:sepia-[0.1]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    )}
                    <div className="p-5 bg-paper">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[10px] text-accent-red tracking-widest uppercase">
                          {project.category.toUpperCase()}
                        </span>
                        <span className="text-ink-faint text-xs">·</span>
                        <span className="font-mono text-[10px] text-ink-faint">{project.year}</span>
                      </div>
                      <h3 className="font-display text-xl font-black text-ink leading-tight mb-1 group-hover:text-accent-red transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-byline text-sm text-ink-light italic mb-3">{project.deck}</p>
                      <p className="font-body text-xs text-ink-faint leading-relaxed mb-4">{project.body}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.stack.map(s => (
                          <span key={s} className="font-mono text-[9px] text-ink-faint border border-rule border-opacity-30 px-1.5 py-0.5">
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 border-t border-rule border-opacity-20 pt-3">
                        <a href={project.live} target="_blank" rel="noopener noreferrer"
                          className="font-ui text-[10px] font-bold tracking-widest uppercase text-ink hover:text-accent-red transition-colors flex items-center gap-1">
                          <ExternalLink size={10} /> Live
                        </a>
                        <a href={project.repo} target="_blank" rel="noopener noreferrer"
                          className="font-ui text-[10px] font-bold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors flex items-center gap-1">
                          <Github size={10} /> Repo
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Brief projects */}
            {briefs.length > 0 && (
              <>
                <div className="h-px bg-rule opacity-20 mb-6" />
                <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-4">
                  ■ BRIEFS
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {briefs.map((project, i) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className="border border-rule border-opacity-20 p-4 bg-paper hover:-translate-y-1 transition-transform duration-200 group"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[9px] text-accent-red tracking-widest uppercase">
                          {project.category.toUpperCase()}
                        </span>
                        <span className="text-ink-faint text-xs">·</span>
                        <span className="font-mono text-[9px] text-ink-faint">{project.year}</span>
                      </div>
                      <h3 className="font-display text-base font-black text-ink leading-tight mb-1 group-hover:text-accent-red transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-body text-xs text-ink-faint leading-relaxed mb-3">{project.deck}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.stack.slice(0, 3).map(s => (
                          <span key={s} className="font-mono text-[9px] text-ink-faint border border-rule border-opacity-30 px-1.5 py-0.5">
                            {s}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-ui text-[10px] font-bold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors flex items-center gap-1"
                      >
                        Read more →
                      </a>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="font-display text-2xl text-ink-faint">No stories in this section.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
