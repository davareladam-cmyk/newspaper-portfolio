'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'
import SectionFlag from '@/components/ui/SectionFlag'
import { Github, Linkedin, Twitter, Send } from 'lucide-react'

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ to: '', subject: '', message: '' })

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.to || !form.subject || !form.message) return

    setFormState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('sent')
        setForm({ to: '', subject: '', message: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <section id="contact" ref={ref} className="py-20 px-4 md:px-8 lg:px-12 bg-paper-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <SectionFlag>Send a Dispatch</SectionFlag>
          <div className="h-px bg-rule opacity-20 mt-3 mb-4" />
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink">
            REACH THE NEWSROOM
          </h2>
          <p className="font-mono text-xs text-ink-faint tracking-widest mt-2">
            JAKARTA, INDONESIA — {today}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_380px] gap-0">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="pr-0 lg:pr-10"
          >
            <p className="font-body text-sm text-ink-light leading-relaxed mb-8">
              Whether you have a project in mind, a question to ask, or simply want to connect — the dispatch line is always open. Responses typically within 24 hours.
            </p>

            {formState === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-rule border-opacity-30 p-8 text-center"
              >
                <p className="font-mono text-xs text-accent-red tracking-widest uppercase mb-3">
                  ✓ DISPATCH RECEIVED
                </p>
                <p className="font-display text-xl font-bold text-ink">
                  Message transmitted successfully.
                </p>
                <p className="font-body text-sm text-ink-faint mt-2">
                  We&apos;ll respond within 24 hours.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="mt-6 font-ui text-xs font-bold tracking-widest uppercase text-ink-faint hover:text-ink transition-colors"
                >
                  Send another dispatch →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* TO field */}
                <div>
                  <label className="font-mono text-[10px] text-ink-faint tracking-widest uppercase block mb-2">
                    FROM:
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.to}
                    onChange={e => setForm(f => ({ ...f, to: e.target.value }))}
                    className="telegram-input"
                  />
                </div>

                {/* SUBJECT field */}
                <div>
                  <label className="font-mono text-[10px] text-ink-faint tracking-widest uppercase block mb-2">
                    SUBJECT:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="What's the story?"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className="telegram-input"
                  />
                </div>

                {/* MESSAGE field */}
                <div>
                  <label className="font-mono text-[10px] text-ink-faint tracking-widest uppercase block mb-2">
                    MESSAGE:
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Your dispatch..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="telegram-input resize-none"
                  />
                </div>

                {formState === 'error' && (
                  <p className="font-mono text-xs text-accent-red tracking-widest">
                    TRANSMISSION FAILED — Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className="inline-flex items-center gap-3 font-ui text-xs font-bold tracking-widest uppercase bg-ink text-paper px-8 py-4 hover:bg-ink-light transition-colors disabled:opacity-50"
                >
                  <Send size={12} />
                  {formState === 'sending' ? 'TRANSMITTING...' : 'SEND DISPATCH'}
                </button>
              </form>
            )}
          </motion.div>

          {/* Column rule */}
          <div className="hidden lg:block w-px bg-rule opacity-20 mx-8" />

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-10 lg:mt-0"
          >
            {/* Contact box */}
            <div className="border border-rule border-opacity-30 p-6 mb-6">
              <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-4 border-b border-rule border-opacity-20 pb-2">
                ■ CONTACT THE NEWSROOM
              </p>
              <dl className="space-y-4">
                <div>
                  <dt className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-1">Email</dt>
                  <dd>
                    <a href={`mailto:${PERSONAL.email}`} className="font-body text-sm text-ink hover:text-accent-red transition-colors">
                      {PERSONAL.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-1">Location</dt>
                  <dd className="font-body text-sm text-ink-light">{PERSONAL.location}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-1">Availability</dt>
                  <dd className="font-body text-sm text-ink-light">{PERSONAL.availability}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-1">Response Time</dt>
                  <dd className="font-body text-sm text-ink-light">Within 24 hours</dd>
                </div>
              </dl>
            </div>

            {/* Wire services / Social */}
            <div className="border border-rule border-opacity-30 p-6">
              <p className="font-mono text-[10px] text-ink-faint tracking-widest uppercase mb-4 border-b border-rule border-opacity-20 pb-2">
                ■ WIRE SERVICES
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={PERSONAL.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm text-ink-light hover:text-ink transition-colors group"
                >
                  <Github size={14} className="text-ink-faint group-hover:text-ink transition-colors" />
                  <span>GitHub</span>
                  <span className="font-mono text-[9px] text-ink-faint ml-auto tracking-widest">GH</span>
                </a>
                <a
                  href={PERSONAL.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm text-ink-light hover:text-ink transition-colors group"
                >
                  <Linkedin size={14} className="text-ink-faint group-hover:text-ink transition-colors" />
                  <span>LinkedIn</span>
                  <span className="font-mono text-[9px] text-ink-faint ml-auto tracking-widest">LI</span>
                </a>
                <a
                  href={PERSONAL.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm text-ink-light hover:text-ink transition-colors group"
                >
                  <Twitter size={14} className="text-ink-faint group-hover:text-ink transition-colors" />
                  <span>Twitter / X</span>
                  <span className="font-mono text-[9px] text-ink-faint ml-auto tracking-widest">TW</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
