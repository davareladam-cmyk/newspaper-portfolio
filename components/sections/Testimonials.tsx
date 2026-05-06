'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { TESTIMONIALS } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'

const ROTATIONS = [-1.2, 0.8, -0.5, 1.0]

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let animFrame: number
    let scrollPos = 0
    const speed = 0.5

    const animate = () => {
      if (!isPaused) {
        scrollPos += speed
        if (scrollPos >= track.scrollWidth / 2) {
          scrollPos = 0
        }
        track.scrollLeft = scrollPos
      }
      animFrame = requestAnimationFrame(animate)
    }

    animFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animFrame)
  }, [isPaused])

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-paper-dark overflow-hidden">
      <div className="px-4 md:px-8 lg:px-12 max-w-7xl mx-auto mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionFlag>Letters to the Editor</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-4" />
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink">
            LETTERS TO THE EDITOR
          </h2>
          <p className="font-byline text-sm text-ink-faint italic mt-2">
            Correspondence received from colleagues, clients, and collaborators.
          </p>
        </motion.div>
      </div>

      {/* Carousel */}
      <div
        ref={trackRef}
        className="testimonial-track px-4 md:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Duplicate for infinite scroll */}
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: (i % TESTIMONIALS.length) * 0.1, duration: 0.5 }}
            className="testimonial-card w-[320px] md:w-[380px]"
            style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)` }}
          >
            <div className="bg-white border border-rule border-opacity-20 p-6 shadow-sm">
              {/* Letterhead */}
              <div className="border-b-2 border-ink pb-3 mb-4">
                <p className="font-mono text-[9px] text-ink-faint tracking-widest uppercase">
                  TO THE EDITOR
                </p>
                <p className="font-mono text-[9px] text-ink-faint tracking-widest mt-0.5">
                  {t.date}
                </p>
              </div>

              {/* Quote */}
              <p className="font-body text-sm text-ink-light leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Signature */}
              <div className="border-t border-rule border-opacity-20 pt-4">
                <p className="font-display text-base font-bold text-ink">{t.author}</p>
                <p className="font-byline text-xs text-ink-faint italic">{t.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
