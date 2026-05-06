'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname}>
        {/* Sweep in */}
        <motion.div
          className="page-transition"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 0 }}
          exit={{ scaleX: 0 }}
          style={{ transformOrigin: 'left' }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
