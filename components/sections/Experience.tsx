'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { EXPERIENCE } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%'])

  return (
    <section id="experience" ref={ref} className="py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <SectionFlag>The Record</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-4" />
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink">
            EMPLOYMENT RECORD: A VERIFIED HISTORY
          </h2>
          <p className="font-byline text-sm text-ink-faint italic mt-2">
            A chronological account of professional engagements, verified and on record.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-rule opacity-10 hidden md:block" />
          <motion.div
            className="absolute left-1/2 top-0 w-px bg-ink opacity-30 hidden md:block"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 ${
                  i % 2 === 0 ? '' : 'md:direction-rtl'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 top-6 -translate-x-1/2 hidden md:block">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: i * 0.15 + 0.3, duration: 0.3 }}
                    className="w-3 h-3 rounded-full bg-ink border-2 border-paper"
                  />
                </div>

                {/* Content — alternating sides */}
                {i % 2 === 0 ? (
                  <>
                    <div className="md:text-right md:pr-8">
                      <span className="font-mono text-xs text-ink-faint tracking-widest">
                        {job.period}
                      </span>
                      <p className="font-byline text-sm text-ink-faint italic mt-1">
                        {job.location}
                      </p>
                    </div>
                    <div className="md:pl-8 border-l border-rule border-opacity-20 md:border-l-0 pl-4 md:pl-0">
                      <h3 className="font-display text-xl md:text-2xl font-black text-ink leading-tight">
                        {job.company}
                      </h3>
                      <p className="font-byline text-base text-ink-light italic mb-3">
                        {job.role}
                      </p>
                      <div className="h-px bg-rule opacity-20 mb-3" />
                      <ul className="space-y-2">
                        {job.bullets.map((bullet, j) => (
                          <li key={j} className="font-body text-sm text-ink-light leading-relaxed flex gap-2">
                            <span className="text-accent-red shrink-0 mt-0.5">—</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:text-right md:pr-8 border-r border-rule border-opacity-20 md:border-r-0 pr-4 md:pr-0 order-2 md:order-1">
                      <h3 className="font-display text-xl md:text-2xl font-black text-ink leading-tight">
                        {job.company}
                      </h3>
                      <p className="font-byline text-base text-ink-light italic mb-3">
                        {job.role}
                      </p>
                      <div className="h-px bg-rule opacity-20 mb-3" />
                      <ul className="space-y-2">
                        {job.bullets.map((bullet, j) => (
                          <li key={j} className="font-body text-sm text-ink-light leading-relaxed flex gap-2 md:flex-row-reverse md:text-right">
                            <span className="text-accent-red shrink-0 mt-0.5 md:order-first">—</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:pl-8 order-1 md:order-2">
                      <span className="font-mono text-xs text-ink-faint tracking-widest">
                        {job.period}
                      </span>
                      <p className="font-byline text-sm text-ink-faint italic mt-1">
                        {job.location}
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
