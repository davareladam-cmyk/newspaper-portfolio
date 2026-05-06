interface DropCapProps {
  children: React.ReactNode
  className?: string
}

export default function DropCap({ children, className = '' }: DropCapProps) {
  return (
    <p className={`drop-cap font-body text-base leading-relaxed text-ink-light ${className}`}>
      {children}
    </p>
  )
}
