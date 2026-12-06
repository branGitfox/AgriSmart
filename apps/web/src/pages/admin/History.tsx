import { useState } from 'react'
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  CloudRain,
  Droplets,
  Filter,
  Radio,
  Search,
  Sprout,
} from 'lucide-react'
import { CARD } from '../../components/ui/agriShared'

const HISTORY = [
  {
    id: 'H-01',
    date: 'Aujourd’hui · 14:32',
    category: 'Irrigation',
    title: 'Alerte d’humidité détectée',
    detail: 'Humidité à 24 % sur la parcelle A (Manioc), sous le seuil recommandé de 30 %.',
    icon: Droplets,
    tone: 'text-red-700 bg-red-500/10',
  },
  {
    id: 'H-02',
    date: 'Aujourd’hui · 13:58',
    category: 'Météo',
    title: 'Prévision de pluie actualisée',
    detail: 'Averse de 14 à 18 mm prévue sur la parcelle C en fin de journée.',
    icon: CloudRain,
    tone: 'text-sky-700 bg-sky-500/10',
  },
  {
    id: 'H-03',
    date: 'Aujourd’hui · 12:15',
    category: 'Capteurs',
    title: 'Mesure synchronisée',
    detail: 'Les données des 8 capteurs LoRaWAN ont été reçues.',
    icon: Radio,
    tone: 'text-[var(--primary-text)] bg-[var(--primary-soft)]',
  },
  {
    id: 'H-04',
    date: 'Aujourd’hui · 09:40',
    category: 'Parcelles',
    title: 'État des cultures mis à jour',
    detail: 'L’indice de vigueur de la parcelle B est stable à 0,78.',
    icon: Sprout,
    tone: 'text-[var(--primary-text)] bg-[var(--primary-soft)]',
  },
  {
    id: 'H-05',
    date: 'Hier · 16:45',
    category: 'Irrigation',
    title: 'Arrosage de la parcelle B terminé',
    detail: 'Apport de 12 mm terminé. Durée totale : 38 minutes.',
    icon: CheckCircle2,
    tone: 'text-[var(--primary-text)] bg-[var(--primary-soft)]',
  },
  {
    id: 'H-06',
    date: 'Hier · 08:10',
    category: 'Exploitation',
    title: 'Nouvelle saison enregistrée',
    detail: 'Le calendrier cultural de la saison a été mis à jour.',
    icon: CalendarDays,
    tone: 'text-amber-700 bg-amber-500/10',
  },
]

const CATEGORIES = ['Tout', 'Irrigation', 'Météo', 'Capteurs', 'Parcelles', 'Exploitation']

export default function History() {
  const [category, setCategory] = useState('Tout')
  const [query, setQuery] = useState('')

  const filteredHistory = HISTORY.filter((entry) => {
    const matchesCategory = category === 'Tout' || entry.category === category
    const searchText = `${entry.title} ${entry.detail} ${entry.category}`.toLowerCase()
    return matchesCategory && searchText.includes(query.trim().toLowerCase())
  })

  return (
    <main className="px-4 pb-10 pt-5 md:px-6 md:pt-6">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#161616] md:text-[28px]">Historique</h1>
            <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--primary-text)]">
              {filteredHistory.length} événements
            </span>
          </div>
          <p className="mt-1 text-sm text-[#4b5563]">
            Retrouvez les mesures, alertes et actions récentes de votre exploitation.
          </p>
        </div>

        <label className="flex h-10 items-center gap-2 rounded-xl border border-white/75 bg-white px-3.5 focus-within:border-[var(--primary-border)] lg:w-72">
          <Search size={15} className="shrink-0 text-[#4b5563]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher dans l’historique"
            className="w-full bg-transparent text-[13px] text-[#161616] outline-none placeholder:text-neutral-400"
          />
        </label>
      </div>

      <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1">
        <Filter size={15} className="shrink-0 text-[#6b7280]" />
        {CATEGORIES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setCategory(option)}
            className={`h-9 shrink-0 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
              category === option
                ? 'bg-[var(--primary)] text-white'
                : 'border border-white/70 bg-white text-[#374151] hover:bg-[var(--primary-soft)]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <section className={`${CARD} p-5 md:p-7`}>
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#374151]">
          <Activity size={16} className="text-[var(--primary-text)]" />
          Activité récente
        </div>
        <div className="relative">
          <div className="absolute bottom-4 left-[17px] top-4 w-px bg-[var(--primary-border)]" />
          <div className="flex flex-col gap-5">
            {filteredHistory.map((entry) => {
              const Icon = entry.icon
              return (
                <article key={entry.id} className="relative flex gap-4">
                  <span className={`z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ${entry.tone}`}>
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1 border-b border-black/[0.06] pb-5 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h2 className="text-sm font-semibold text-[#161616]">{entry.title}</h2>
                      <time className="text-xs text-[#6b7280]">{entry.date}</time>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#4b5563]">{entry.detail}</p>
                    <span className="mt-2 inline-flex rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-[#4b5563]">
                      {entry.category}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        {!filteredHistory.length && (
          <div className="py-10 text-center text-sm text-[#6b7280]">
            Aucun événement ne correspond à cette recherche.
          </div>
        )}
      </section>
    </main>
  )
}
