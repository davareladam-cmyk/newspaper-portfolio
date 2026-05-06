'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { pullQuoteVariants } from '@/lib/animations'

interface PullQuoteProps {
  quote: string
  attribution?: string
  className?: string
}

export default function PullQuote({ quote, attribution, className = '' }: PullQuoteProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      variants={pullQuoteVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={`pull-quote text-center px-4 md:px-12 ${className}`}
    >
      <p
        className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight text-ink"
        style={{ fontStyle: 'italic' }}
      >
        &ldquo;{quote}&rdquo;
      </p>
      {attribution && (
        <p className="font-byline text-sm text-ink-faint mt-4 tracking-widest uppercase">
          — {attribution}
        </p>
      )}
    </motion.div>
  )
}
