import { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const base = 'font-ui font-bold tracking-widest uppercase transition-all duration-200 inline-flex items-center gap-2'

  const variants = {
    primary: 'bg-ink text-paper hover:bg-ink-light border border-ink',
    outline: 'bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper',
    ghost: 'bg-transparent text-ink-light hover:text-ink border border-transparent',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-xs px-6 py-3',
    lg: 'text-sm px-8 py-4',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
