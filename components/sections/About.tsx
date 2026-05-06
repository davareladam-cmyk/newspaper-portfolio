'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { PERSONAL } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'
import DropCap from '@/components/ui/DropCap'
import PullQuote from '@/components/ui/PullQuote'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  return (
    <section id="about" ref={ref} className="py-20 px-4 md:px-8 lg:px-12 bg-paper-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <SectionFlag>About</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-6" />
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-ink">
            DEVELOPER PROFILE: {PERSONAL.name.toUpperCase()}
          </h2>
          <p className="font-mono text-xs text-ink-faint tracking-widest mt-2">
            JAKARTA, INDONESIA — {today}
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_380px] gap-0">
          {/* Left: Bio */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="pr-0 lg:pr-10"
          >
            <motion.div variants={staggerItem}>
              <DropCap className="mb-5">
                {PERSONAL.bio}
              </DropCap>
            </motion.div>

            <motion.p variants={staggerItem} className="font-body text-sm text-ink-light leading-relaxed mb-5">
              The journey began in 2019 with a simple belief: that the best software is invisible — it simply works, delights, and gets out of the way. That philosophy has guided every line of code written, every architecture decision made, and every product shipped since.
            </motion.p>

            <motion.p variants={staggerItem} className="font-body text-sm text-ink-light leading-relaxed mb-8">
              Today, that means building with Next.js, TypeScript, and a deep respect for performance and accessibility. It means caring about the humans who use the software as much as the engineers who build it. And it means never shipping something you wouldn&apos;t be proud to put your name on.
            </motion.p>

            <motion.div variants={staggerItem}>
              <PullQuote quote={PERSONAL.philosophy} />
            </motion.div>
          </motion.div>

          {/* Column rule */}
          <div className="hidden lg:block w-px bg-rule opacity-20 mx-8" />

          {/* Right: Portrait + Fast Facts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 lg:mt-0"
          >
            {/* Portrait */}
            <div className="relative border border-rule border-opacity-20 overflow-hidden mb-3"
              style={{ aspectRatio: '3/4' }}>
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt={`Portrait of ${PERSONAL.name}`}
                fill
                className="object-cover transition-all duration-500 hover:sepia-[0.2]"
                sizes="380px"
              />
            </div>
            <p className="font-byline text-xs text-ink-faint italic border-t border-rule border-opacity-20 pt-2 mb-6">
              {PERSONAL.name}, photographed in Jakarta. &ldquo;Building things people love.&rdquo;
            </p>

            {/* Fast Facts box */}
            <div className="border border-rule border-opacity-30 p-5">
              <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-4 border-b border-rule border-opacity-20 pb-2">
                ■ FAST FACTS
              </p>
              <dl className="space-y-3">
                {[
                  { label: 'Full Name', value: PERSONAL.name },
                  { label: 'Location', value: PERSONAL.location },
                  { label: 'Experience', value: PERSONAL.experience },
                  { label: 'Availability', value: PERSONAL.availability },
                  { label: 'Email', value: PERSONAL.email },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-baseline gap-4">
                    <dt className="font-mono text-[10px] text-ink-faint tracking-wider uppercase shrink-0">
                      {label}
                    </dt>
                    <div className="flex-1 border-b border-dotted border-rule border-opacity-30" />
                    <dd className="font-body text-xs text-ink-light text-right shrink-0">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
