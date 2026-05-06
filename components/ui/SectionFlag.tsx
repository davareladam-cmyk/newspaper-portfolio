'use client'

interface SectionFlagProps {
  children: React.ReactNode
  className?: string
}

export default function SectionFlag({ children, className = '' }: SectionFlagProps) {
  return (
    <span className={`section-flag ${className}`}>
      <span>■</span>
      {children}
    </span>
  )
}
