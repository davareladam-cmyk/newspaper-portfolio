'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SKILLS, PERSONAL } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'

interface SkillBarProps {
  name: string
  level: number
  index: number
  inView: boolean
}

function SkillBar({ name, level, index, inView }: SkillBarProps) {
  const dots = Array.from({ length: 5 }, (_, i) => i < level)

  return (
    <div className="flex items-baseline justify-between gap-2 py-1.5 border-b border-rule border-opacity-10 last:border-0">
      <span className="font-body text-sm text-ink-light">{name}</span>
      <div className="flex items-center gap-0.5 shrink-0">
        {dots.map((filled, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.15 }}
            animate={inView ? { opacity: filled ? 1 : 0.15 } : { opacity: 0.15 }}
            transition={{ delay: index * 0.05 + i * 0.03, duration: 0.3 }}
            className="font-mono text-sm text-ink"
            style={{ opacity: filled ? 1 : 0.15 }}
          >
            ●
          </motion.span>
        ))}
      </div>
    </div>
  )
}

interface SkillColumnProps {
  title: string
  label: string
  skills: { name: string; level: number }[]
  inView: boolean
  delay?: number
}

function SkillColumn({ title, label, skills, inView, delay = 0 }: SkillColumnProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="border border-rule border-opacity-20 p-5"
    >
      {/* Classifieds header */}
      <div className="border-b-2 border-ink mb-3 pb-2">
        <span className="font-mono text-[9px] text-accent-red tracking-widest uppercase block mb-1">
          {label}
        </span>
        <h3 className="font-display text-lg font-black text-ink uppercase tracking-tight">
          {title}
        </h3>
      </div>

      <div className="space-y-0">
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            index={i}
            inView={inView}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <SectionFlag>Classifieds</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-4" />
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <h2 className="font-display text-3xl md:text-4xl font-black text-ink">
              SKILLS & CAPABILITIES
            </h2>
            <p className="font-mono text-xs text-ink-faint tracking-widest">
              OFFERED · AVAILABLE IMMEDIATELY
            </p>
          </div>
          <p className="font-byline text-sm text-ink-faint italic mt-2">
            Proficiency rated on a five-point scale. All skills battle-tested in production environments.
          </p>
        </motion.div>

        {/* Classifieds grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkillColumn
            title="Languages"
            label="OFFERED"
            skills={SKILLS.languages}
            inView={inView}
            delay={0.1}
          />
          <SkillColumn
            title="Frameworks"
            label="OFFERED"
            skills={SKILLS.frameworks}
            inView={inView}
            delay={0.2}
          />
          <SkillColumn
            title="Tools & Infra"
            label="WANTED"
            skills={SKILLS.tools}
            inView={inView}
            delay={0.3}
          />
          <SkillColumn
            title="Design"
            label="OFFERED"
            skills={SKILLS.design}
            inView={inView}
            delay={0.4}
          />
        </div>

        {/* Bottom classified ad style note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 border border-rule border-opacity-20 p-4 bg-paper-dark"
        >
          <div className="flex flex-wrap items-center gap-6 justify-between">
            <div>
              <p className="font-mono text-[10px] text-accent-red tracking-widest uppercase mb-1">
                ■ NOTICE
              </p>
              <p className="font-body text-sm text-ink-light">
                Always learning. Currently exploring: <span className="text-ink font-semibold">Rust, WebAssembly, AI/ML integration</span>
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] text-ink-faint tracking-widest">
                CONTACT FOR RATES
              </p>
              <p className="font-display text-sm font-bold text-ink">{PERSONAL.email}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
