import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react'
import { CARD, humColor, type ParcelItem, STATUS_TONES } from './agriShared'

const FILTERS = ['Tous', 'À irriguer', 'Normal', 'À surveiller (Fort)', 'Optimal']

export default function ParcelTable({
  parcels,
  valve,
  onToggleValve,
}: {
  parcels: ParcelItem[]
  valve: boolean
  onToggleValve: () => void
}) {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('Tous')
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState<string | null>(null)

  const rows = useMemo(
    () =>
      parcels.filter(
        (p) =>
          (filter === 'Tous' || p.status === filter) &&
          `${p.name} ${p.soil} ${p.id}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [parcels, q, filter],
  )

  const th =
    'bg-[#f2f7f4] text-left text-xs font-semibold uppercase tracking-[0.5px] text-[#36413b] px-4 py-3.5 first:rounded-l-xl last:rounded-r-xl'
  const td = 'px-4 py-4 align-middle text-[13px]'

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.22 }}
      className={`${CARD} p-6 mb-6`}
    >
      <div className="flex flex-wrap justify-between items-start gap-4 mb-5">
        <div>
          <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em] text-[#161616]">
            État télémétrique des parcelles
          </h3>
          <p className="mt-1 text-[13px] text-[#4b5a52]">
            Synthèse temps réel des capteurs d&apos;humidité capacitive et caractéristiques pédologiques
          </p>
        </div>

        <div className="relative flex gap-2 w-full sm:w-auto">
          <label className="glass-input flex items-center gap-2 h-10 px-3.5 rounded-full flex-1 sm:flex-none sm:w-[220px]">
            <Search size={14} className="text-[#4b5a52]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filtrer une parcelle..."
              className="w-full bg-transparent outline-none text-[13px]"
            />
          </label>
          <button
            type="button"
            onClick={() => setMenu(!menu)}
            className="btn-secondary-glass flex items-center gap-2 h-10 px-4 rounded-full text-[13px] font-medium cursor-pointer"
          >
            <SlidersHorizontal size={14} /> {filter === 'Tous' ? 'Filtres' : filter}
          </button>

          <AnimatePresence>
            {menu && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="glass-modal absolute right-0 top-[46px] w-48 p-1.5 z-20 rounded-2xl"
              >
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setFilter(f)
                      setMenu(false)
                    }}
                    className={`block w-full text-left px-3 py-2 text-[13px] rounded-xl hover:bg-[var(--primary-soft)] cursor-pointer transition-colors ${
                      f === filter ? 'bg-[var(--primary-soft-strong)] font-semibold text-[var(--primary-text)]' : ''
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse">
          <thead>
            <tr>
              <th className={th}>Parcelle &amp; culture</th>
              <th className={th}>Type de sol</th>
              <th className={th}>Superficie</th>
              <th className={th}>Humidité sol</th>
              <th className={th}>Statut agrologique</th>
              <th className={th}>Dernière mesure</th>
              <th className={`${th} !text-right`}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#4b5a52]">
                  Aucune parcelle ne correspond à votre recherche.
                </td>
              </tr>
            )}
            {rows.map((p) => (
              <React.Fragment key={p.id}>
                <tr className="border-b border-black/[0.05] hover:bg-white/60 transition-colors">
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full grid place-items-center shrink-0 text-[13px] font-bold bg-[var(--primary-soft)] text-[var(--primary-text)] border border-[var(--primary-border)]">
                        {p.id}
                      </span>
                      <div>
                        <b className="block text-base font-semibold leading-snug text-[#161616]">{p.name}</b>
                        <small className="block max-w-[160px] text-[11px] font-medium leading-tight text-[#4b5a52]">
                          {p.note}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td className={td}>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/70 border border-black/[0.06] text-[#374151]">
                      {p.soil}
                    </span>
                  </td>
                  <td className={`${td} font-medium kpi-num`}>{p.area}</td>
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <span className="w-16 h-2 rounded-full overflow-hidden shrink-0 bg-black/8">
                        <motion.i
                          initial={{ width: 0 }}
                          animate={{ width: `${p.hum}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="block h-full rounded-full"
                          style={{ background: humColor(p.hum) }}
                        />
                      </span>
                      <b className="w-11 text-base font-semibold kpi-num">{p.hum} %</b>
                    </div>
                  </td>
                  <td className={td}>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold leading-[14px] px-2.5 py-1 rounded-full whitespace-nowrap ${STATUS_TONES[p.tone]}`}
                    >
                      <i className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                      {p.status}
                    </span>
                  </td>
                  <td className={td}>
                    <div className="text-[#36413b] whitespace-nowrap">{p.last}</div>
                  </td>
                  <td className={`${td} text-right`}>
                    {p.action ? (
                      <button
                        type="button"
                        onClick={onToggleValve}
                        className={`whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                          valve ? 'bg-red-600 hover:bg-red-700 text-white' : 'btn-primary-glass'
                        }`}
                      >
                        {valve ? 'Arrêter vanne' : 'Démarrer vanne'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-label="Détails"
                        onClick={() => setOpen(open === p.id ? null : p.id)}
                        className="p-2 rounded-full hover:bg-white/70 text-[#36413b] cursor-pointer"
                      >
                        <ChevronRight size={16} className={`transition-transform duration-200 ${open === p.id ? 'rotate-90' : ''}`} />
                      </button>
                    )}
                  </td>
                </tr>
                {open === p.id && (
                  <tr>
                    <td colSpan={7} className="px-4 py-3 text-[13px] text-[#4b5a52] bg-white/45">
                      Parcelle {p.id} — {p.name} · {p.note} · sol {p.soil.toLowerCase()} · {p.area} · humidité {p.hum}% ·
                      dernière mesure : {p.last.toLowerCase()}.
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  )
}
