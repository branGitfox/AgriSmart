import React from 'react'
import { motion } from 'framer-motion'
import { CARD, PILL_TONES, type Tone } from './agriShared'

export function Pill({
  tone = 'green',
  className = '',
  children,
}: {
  tone?: Tone
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-semibold leading-[14px] px-2.5 py-0.5 rounded-full whitespace-nowrap ${PILL_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  return (
    <div className="mt-auto pt-3 flex items-center gap-2.5 text-[13px] font-semibold">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`relative w-11 h-6 rounded-full shrink-0 transition-colors duration-200 cursor-pointer ${
          on ? 'bg-[var(--primary)] shadow-[0_4px_14px_var(--primary-glow)]' : 'bg-black/15'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            on ? 'translate-x-5' : ''
          }`}
        />
      </button>
      <span className={on ? 'text-[#161616]' : 'text-[#5b6b62]'}>{on ? label : 'Inactif'}</span>
    </div>
  )
}

export function KpiCard({
  label,
  icon: Icon,
  red = false,
  delay = 0,
  children,
  foot,
}: {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  red?: boolean
  delay?: number
  children: React.ReactNode
  foot: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={`${CARD} p-5 min-h-[180px] flex flex-col`}
    >
      <div className="flex justify-between items-start gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.7px] text-[#4b5a52] leading-4 pt-1">
          {label}
        </span>
        <span
          className={`w-11 h-11 rounded-full grid place-items-center shrink-0 border transition-transform duration-200 ${
            red
              ? 'bg-red-500/15 text-[#b91c1c] border-red-500/20'
              : 'bg-[var(--primary-soft)] text-[var(--primary-text)] border-[var(--primary-border)]'
          }`}
        >
          <Icon size={20} />
        </span>
      </div>
      <div className="my-2 kpi-num">{children}</div>
      <div className="mt-auto pt-2">{foot}</div>
    </motion.div>
  )
}
