'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface ColumnRuleProps {
  className?: string
  vertical?: boolean
}

export default function ColumnRule({ className = '', vertical = true }: ColumnRuleProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  if (!vertical) {
    return (
      <motion.div
        ref={ref}
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`h-px bg-rule opacity-30 ${className}`}
      />
    )
  }

  return (
    <div ref={ref} className={`relative flex justify-center ${className}`}>
      <motion.div
        initial={{ scaleY: 0, transformOrigin: 'top' }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-px bg-rule opacity-30 absolute inset-y-0"
      />
    </div>
  )
}
