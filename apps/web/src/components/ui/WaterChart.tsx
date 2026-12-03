import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ComposedChart, Area, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceArea, CartesianGrid,
} from 'recharts'
import { CARD, CHART_SETS, type PeriodKey } from './agriShared'

function ChartTip({ active, payload }: { active?: boolean; payload?: { payload: { label: string; h: number; r: number } }[] }) {
  if (!active || !payload || !payload.length) return null
  const p = payload[0].payload
  const inZone = p.h >= 45 && p.h <= 60
  return (
    <div className="bg-[#0e2418]/95 backdrop-blur-md text-white rounded-xl px-3.5 py-2.5 text-xs shadow-xl border border-white/10">
      <div className="font-semibold text-[#86efac] mb-1">{p.label}</div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-white/75">Humidité sol :</span>
        <b className="font-bold">{p.h} %</b>
      </div>
      <div className="flex items-center justify-between gap-4 mt-0.5">
        <span className="text-white/75">Pluviométrie :</span>
        <b className="font-bold text-[#7dd3fc]">{p.r} mm</b>
      </div>
      <div className={`mt-1.5 pt-1 border-t border-white/10 text-[10px] font-semibold ${inZone ? 'text-[#4ade80]' : 'text-amber-300'}`}>
        {inZone ? '● Dans la plage optimale (45–60 %)' : '● Hors plage optimale'}
      </div>
    </div>
  )
}

export default function WaterChart({ period }: { period: PeriodKey }) {
  const set = CHART_SETS[period]
  const [showHum, setShowHum] = useState(true)
  const [showRain, setShowRain] = useState(true)
  const [showZone, setShowZone] = useState(true)

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className={`${CARD} p-6`}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h3 className="m-0 text-xl font-semibold leading-snug text-[#132a1e]">
            Dynamique hydrique &amp; Pluviométrie
          </h3>
          <p className="mt-1 text-[13px] text-[#4b5a52] leading-relaxed">{set.sub}</p>
        </div>

        {/* Légende interactive cliquable */}
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setShowHum(!showHum)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
              showHum
                ? 'bg-[var(--primary-soft)] border-[var(--primary-border)] text-[var(--primary-text)]'
                : 'bg-black/5 border-transparent text-[#85948c] opacity-60'
            }`}
          >
            <i className="w-2 h-2 rounded-full bg-[#65a30d]" />
            Humidité (%)
          </button>
          <button
            type="button"
            onClick={() => setShowRain(!showRain)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
              showRain
                ? 'bg-[#e0f2fe] border-[#0284c7]/20 text-[#0c4a7a]'
                : 'bg-[#f4f6f5] border-transparent text-[#85948c] opacity-60'
            }`}
          >
            <i className="w-2 h-2 rounded-full bg-[#0284c7]" />
            Pluie (mm)
          </button>
          <button
            type="button"
            onClick={() => setShowZone(!showZone)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
              showZone
                ? 'bg-[var(--primary-soft)] border-[var(--primary-border)] text-[var(--primary-text)]'
                : 'bg-black/5 border-transparent text-[#85948c] opacity-60'
            }`}
          >
            <i className="w-2 h-2 rounded-full bg-[#c6f26b]" />
            Optimum 45-60%
          </button>
        </div>
      </div>

      <div className="mt-5 h-72 rounded-2xl bg-white/45 border border-white/70 p-3">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={set.data} margin={{ top: 12, right: 8, left: -12, bottom: 2 }}>
            <defs>
              <linearGradient id="humAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#84cc16" stopOpacity={0.36} />
                <stop offset="85%" stopColor="#c6f26b" stopOpacity={0.04} />
              </linearGradient>
              <linearGradient id="rainBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.75} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2ece5" />
            <XAxis
              dataKey="d"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#3d4b44' }}
              dy={6}
            />
            <YAxis
              yAxisId="h"
              domain={[0, 80]}
              ticks={[0, 20, 40, 60, 80]}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11, fontWeight: 500, fill: '#5b6b62' }}
            />
            <YAxis
              yAxisId="r"
              orientation="right"
              domain={[0, 50]}
              ticks={[0, 15, 30, 45]}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}mm`}
              tick={{ fontSize: 10, fontWeight: 500, fill: '#0284c7' }}
            />
            {showZone && (
              <ReferenceArea yAxisId="h" y1={45} y2={60} fill="#c6f26b" fillOpacity={0.24} />
            )}
            <Tooltip content={<ChartTip />} cursor={{ stroke: '#65a30d', strokeOpacity: 0.25, strokeDasharray: '4 4' }} />
            {showRain && (
              <Bar yAxisId="r" dataKey="r" fill="url(#rainBarGrad)" radius={[6, 6, 0, 0]} barSize={18} />
            )}
            {showHum && (
              <Area
                yAxisId="h"
                type="monotone"
                dataKey="h"
                stroke="#65a30d"
                strokeWidth={2.5}
                fill="url(#humAreaGrad)"
                dot={{ r: 3.5, fill: '#84cc16', stroke: '#ffffff', strokeWidth: 1.5 }}
                activeDot={{ r: 5.5, fill: '#4d7c0f', stroke: '#ffffff', strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  )
}
