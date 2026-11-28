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
                ? 'bg-[#e8f7ec] border-[#064e2b]/20 text-[#064e2b]'
                : 'bg-[#f4f6f5] border-transparent text-[#85948c] opacity-60'
            }`}
          >
            <i className="w-2 h-2 rounded-full bg-[#059669]" />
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
                ? 'bg-[#dcfce7] border-[#16a34a]/20 text-[#15803d]'
                : 'bg-[#f4f6f5] border-transparent text-[#85948c] opacity-60'
            }`}
          >
            <i className="w-2 h-2 rounded-full bg-[#4ade80]" />
            Optimum 45-60%
          </button>
        </div>
      </div>

      <div className="mt-5 h-72 rounded-2xl bg-gradient-to-b from-[#f6fbf7] to-white border border-[#064e2b]/[0.07] p-3">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={set.data} margin={{ top: 12, right: 8, left: -12, bottom: 2 }}>
            <defs>
              <linearGradient id="humAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.34} />
                <stop offset="85%" stopColor="#10b981" stopOpacity={0.03} />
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
              <ReferenceArea yAxisId="h" y1={45} y2={60} fill="#86efac" fillOpacity={0.22} />
            )}
            <Tooltip content={<ChartTip />} cursor={{ stroke: '#064e2b', strokeOpacity: 0.2, strokeDasharray: '4 4' }} />
            {showRain && (
              <Bar yAxisId="r" dataKey="r" fill="url(#rainBarGrad)" radius={[6, 6, 0, 0]} barSize={18} />
            )}
            {showHum && (
              <Area
                yAxisId="h"
                type="monotone"
                dataKey="h"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#humAreaGrad)"
                dot={{ r: 3.5, fill: '#059669', stroke: '#ffffff', strokeWidth: 1.5 }}
                activeDot={{ r: 5.5, fill: '#064e2b', stroke: '#ffffff', strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  )
}
