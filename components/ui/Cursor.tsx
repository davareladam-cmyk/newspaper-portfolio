'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [delayed, setDelayed] = useState({ x: -100, y: -100 })
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      const target = e.target as HTMLElement
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON'
      )
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDelayed(position)
    }, 80)
    return () => clearTimeout(timeout)
  }, [position])

  return (
    <>
      {/* Ink dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        animate={{ x: position.x - 4, y: position.y - 4 }}
        transition={{ type: 'spring', stiffness: 2000, damping: 50 }}
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: 'var(--ink)',
        }}
      />
      {/* Delayed ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997]"
        animate={{
          x: delayed.x - 16,
          y: delayed.y - 16,
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid var(--ink)',
          opacity: 0.4,
        }}
      />
    </>
  )
}
