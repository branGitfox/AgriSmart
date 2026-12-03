import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Droplet,
  FlaskConical,
  Lightbulb,
  RefreshCw,
  Search,
  ShieldAlert,
  ClipboardList,
  LayoutGrid,
  Clock,
  ChevronDown,
  X,
} from 'lucide-react'
import { CARD, INITIAL_PARCELS, type Tone } from '../../components/ui/agriShared'
import { Pill } from '../../components/ui/UiPrimitives'

type Category = 'all' | 'irrigation' | 'weather' | 'fertilization' | 'health'
type StatusView = 'pending' | 'done' | 'all'

interface RecommendationItem {
  id: string
  parcelId: string
  parcelName: string
  category: Exclude<Category, 'all'>
  priorityLabel: string
  tone: Tone
  title: string
  summary: string
  actionLabel: string
  impact: string
  window: string
  triggers: string[]
  applied: boolean
}

const INITIAL_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'REC-01',
    parcelId: 'A',
    parcelName: 'Manioc',
    category: 'irrigation',
    priorityLabel: 'Priorité haute',
    tone: 'red',
    title: "Irrigation d'urgence requise",
    summary:
      "L'humidité du sol a chuté à 24 %, franchissant le seuil critique de flétrissement (30 %) sur sol ferrallitique. Un stress prolongé compromet la phase de tubérisation.",
    actionLabel: "Planifier l'irrigation",
    impact: 'Volume conseillé : 4 200 L',
    window: "Aujourd'hui · 16:30 – 17:15",
    triggers: ['Humidité 20 cm : 24 %', 'Temp. sol : 27,4 °C', 'ET0 élevée : 4,3 mm/j'],
    applied: false,
  },
  {
    id: 'REC-02',
    parcelId: 'C',
    parcelName: 'Banane plantain',
    category: 'weather',
    priorityLabel: 'Météo',
    tone: 'blue',
    title: "Averse imminente : reporter l'arrosage",
    summary:
      "Précipitations tropicales estimées à 65 % entre 16h30 et 19h00. Éviter toute saturation sur sol argileux pour prévenir l'asphyxie racinaire.",
    actionLabel: "Suspendre l'arrosage",
    impact: "Économie d'eau : 6 800 L",
    window: 'Valable jusqu’à demain 07:00',
    triggers: ['Humidité actuelle : 62 %', 'Pluie prévue : 14–18 mm', 'Sol argileux peu drainant'],
    applied: false,
  },
  {
    id: 'REC-03',
    parcelId: 'A',
    parcelName: 'Manioc',
    category: 'fertilization',
    priorityLabel: 'Priorité moyenne',
    tone: 'red',
    title: 'Correction douce du pH acide (5,9 → 6,4)',
    summary:
      "La mesure de conductivité et de pH indique une légère acidification limitant l'assimilation du phosphore. Un amendement calcique fractionné est conseillé.",
    actionLabel: 'Programmer amendement',
    impact: '+11 % assimilation phosphore',
    window: 'Sous 5 jours · Temps sec',
    triggers: ['pH mesuré : 5,9', 'Phosphore (P) : 42 mg/kg', 'EC : 1,24 mS/cm'],
    applied: false,
  },
  {
    id: 'REC-04',
    parcelId: 'B',
    parcelName: 'Maïs doux',
    category: 'fertilization',
    priorityLabel: 'Optimisation',
    tone: 'green',
    title: 'Apport azoté fractionné au stade V6',
    summary:
      'Le maïs entre en phase de croissance rapide. Un apport ciblé de 35 kg/ha en bordure de rang soutiendra la formation des épis sans lessivage.',
    actionLabel: 'Valider le dosage',
    impact: '+14 % rendement potentiel',
    window: 'Demain matin · 07:00 – 10:00',
    triggers: ['Stade V6 confirmé', 'Humidité optimale : 48 %', 'Azote (N) : 82 mg/kg'],
    applied: false,
  },
  {
    id: 'REC-05',
    parcelId: 'C',
    parcelName: 'Banane plantain',
    category: 'health',
    priorityLabel: 'Prévention',
    tone: 'blue',
    title: 'Contrôle foliaire préventif (cercosporiose)',
    summary:
      "L'humidité ambiante prolongée favorise le développement fongique sur les feuilles basses. Effeuillage sanitaire recommandé après l'épisode pluvieux.",
    actionLabel: 'Assigner à l’équipe',
    impact: 'Protection du feuillage actif',
    window: 'Dans les 48 heures',
    triggers: ['Humidité sol : 62 %', 'Température douce : 25,4 °C', 'Plantation dense'],
    applied: false,
  },
  {
    id: 'REC-06',
    parcelId: 'D',
    parcelName: 'Riz pluvial',
    category: 'irrigation',
    priorityLabel: 'Optimal',
    tone: 'green',
    title: 'Maintenir le régime hydrique actuel',
    summary:
      'Le bas-fond hydromorphe conserve une réserve de 55 %, parfaitement alignée avec les besoins de tallage. Aucune intervention requise.',
    actionLabel: 'Confirmer le suivi',
    impact: 'Équilibre hydrique maintenu',
    window: 'Prochain contrôle dans 24 h',
    triggers: ['Humidité : 55 %', 'pH neutre : 6,5', 'EC : 1,41 mS/cm'],
    applied: true,
  },
]

const CATEGORIES: { id: Category; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'all', label: 'Toutes', icon: LayoutGrid },
  { id: 'irrigation', label: 'Irrigation', icon: Droplet },
  { id: 'weather', label: 'Météo', icon: Cloud },
  { id: 'fertilization', label: 'Fertilisation', icon: FlaskConical },
  { id: 'health', label: 'Phytosanitaire', icon: ShieldAlert },
]

function categoryBadge(cat: RecommendationItem['category']) {
  switch (cat) {
    case 'irrigation':
      return { label: 'Irrigation', icon: Droplet }
    case 'weather':
      return { label: 'Météo', icon: Cloud }
    case 'fertilization':
      return { label: 'Fertilisation', icon: FlaskConical }
    case 'health':
      return { label: 'Phytosanitaire', icon: Lightbulb }
  }
}

export default function RecommendationsPage() {
  const [items, setItems] = useState<RecommendationItem[]>(INITIAL_RECOMMENDATIONS)
  const [category, setCategory] = useState<Category>('all')
  const [statusView, setStatusView] = useState<StatusView>('all')
  const [parcelFilter, setParcelFilter] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>('REC-01')
  const [refreshing, setRefreshing] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const matchCat = category === 'all' || item.category === category
      const matchParcel = parcelFilter === 'all' || item.parcelId === parcelFilter
      const matchStatus =
        statusView === 'all' || (statusView === 'done' ? item.applied : !item.applied)
      const matchQuery =
        !q ||
        `${item.title} ${item.summary} ${item.parcelName} ${item.parcelId}`
          .toLowerCase()
          .includes(q)
      return matchCat && matchParcel && matchStatus && matchQuery
    })
  }, [items, category, parcelFilter, statusView, query])

  const stats = useMemo(() => {
    const pending = items.filter((i) => !i.applied).length
    const urgent = items.filter((i) => !i.applied && i.tone === 'red').length
    const done = items.filter((i) => i.applied).length
    return { pending, urgent, done, total: items.length }
  }, [items])

  const handleToggleApply = (item: RecommendationItem) => {
    const next = !item.applied
    setItems((prev) => prev.map((r) => (r.id === item.id ? { ...r, applied: next } : r)))
    showToast(
      next
        ? `Action enregistrée : "${item.title}" (Parcelle ${item.parcelId}).`
        : `Recommandation ${item.id} remise en attente.`
    )
  }

  const handleRefresh = () => {
    if (refreshing) return
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      showToast('Analyse agronomique actualisée avec les dernières mesures.')
    }, 700)
  }

  return (
    <main className="px-4 md:px-6 pt-5 md:pt-6 pb-10">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-5 right-5 z-[80] flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[var(--primary)] text-[#161616] text-xs font-semibold shadow-xl border border-white/15"
          >
            <CheckCircle2 size={16} className="text-[var(--primary-text)] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl md:text-[28px] font-bold tracking-tight text-[#161616]">
              Recommandations
            </h1>
            <Pill tone={stats.urgent > 0 ? 'red' : 'green'}>
              {stats.urgent > 0 ? `${stats.urgent} priorités hautes` : 'Exploitation équilibrée'}
            </Pill>
          </div>
          <p className="text-sm text-[#4b5563] mt-1">
            Décisions agronomiques ciblées issues des sondes terrain et des prévisions locales
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={parcelFilter}
            onChange={(e) => setParcelFilter(e.target.value)}
            aria-label="Filtrer par parcelle"
            className="h-10 px-3.5 rounded-xl bg-white border border-white/75 text-[13px] font-semibold text-[#161616] outline-none focus:border-[var(--primary-border)] cursor-pointer"
          >
            <option value="all">Toutes les parcelles</option>
            {INITIAL_PARCELS.map((p) => (
              <option key={p.id} value={p.id}>
                Parcelle {p.id} — {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            className="h-10 px-4 rounded-xl bg-[var(--primary)] text-[#161616] text-[13px] font-semibold hover:bg-[var(--primary-hover)] inline-flex items-center gap-2 shadow-[0_8px_24px_var(--primary-glow)] transition-colors cursor-pointer"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            <span>Recalculer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)] grid place-items-center shrink-0">
            <ClipboardList size={18} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              À traiter
            </p>
            <p className="text-xl font-bold text-[#161616] mt-0.5">{stats.pending} actions</p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span
            className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${
              stats.urgent > 0 ? 'bg-[#fee2e2] text-[#b91c1c]' : 'bg-[var(--primary-soft)] text-[var(--primary-text)]'
            }`}
          >
            <AlertTriangle size={18} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Urgences
            </p>
            <p className="text-xl font-bold text-[#161616] mt-0.5">{stats.urgent} critiques</p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[#dbeafe] text-[#0c4a7a] grid place-items-center shrink-0">
            <Droplet size={18} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Économie d&apos;eau
            </p>
            <p className="text-xl font-bold text-[#161616] mt-0.5">6 800 L</p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)] grid place-items-center shrink-0">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Appliquées
            </p>
            <p className="text-xl font-bold text-[#161616] mt-0.5">
              {stats.done} / {stats.total}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {CATEGORIES.map(({ id, label, icon: Icon }) => {
            const active = category === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                className={`h-9 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--primary)] text-[#161616] shadow-[0_4px_14px_var(--primary-glow)]'
                    : 'bg-white text-[#374151] border border-white/70 hover:bg-[var(--primary-soft)]'
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-white/75">
            {(
              [
                { id: 'all', label: 'Toutes' },
                { id: 'pending', label: 'En attente' },
                { id: 'done', label: 'Appliquées' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusView(s.id)}
                className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  statusView === s.id
                    ? 'bg-[var(--primary)] text-[#161616]'
                    : 'text-[#374151] hover:bg-[var(--primary-soft)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 h-9 px-3 rounded-xl bg-white border border-white/75 focus-within:border-[var(--primary-border)] sm:w-56">
            <Search size={14} className="text-[#4b5563] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher..."
              className="w-full bg-transparent outline-none text-xs text-[#161616]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[#4b5563] cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={`${CARD} p-10 text-center`}>
          <p className="text-sm font-semibold text-[#161616]">
            Aucune recommandation ne correspond à ces filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all')
              setStatusView('all')
              setParcelFilter('all')
              setQuery('')
            }}
            className="mt-3 text-xs font-semibold text-[var(--primary-text)] underline cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const cat = categoryBadge(item.category)
              const CatIcon = cat.icon
              const isExpanded = expandedId === item.id
              const bgTone = item.applied
                ? 'bg-white/50'
                : item.tone === 'red'
                ? 'bg-red-500/[0.06]'
                : item.tone === 'blue'
                ? 'bg-sky-500/[0.06]'
                : 'bg-white'

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, delay: idx * 0.03 }}
                  className={`${CARD} ${bgTone} p-5 md:p-6 flex flex-col ${
                    item.applied ? 'opacity-85' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Pill tone={item.applied ? 'green' : item.tone}>
                        {item.applied ? 'Appliquée' : item.priorityLabel}
                      </Pill>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#374151] bg-[#f0faf2] px-2.5 py-0.5 rounded-full">
                        <CatIcon size={11} /> {cat.label}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#4b5563]">
                      Parcelle {item.parcelId} · {item.parcelName}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#161616] leading-snug">{item.title}</h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#3d4b44]">{item.summary}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#4b5563]">
                    <span className="inline-flex items-center gap-1.5 text-[#161616] font-semibold">
                      <Lightbulb size={13} className="text-[var(--primary-text)]" /> {item.impact}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} /> {item.window}
                    </span>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-3.5 border-t border-white/70">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563] mb-2">
                            Indicateurs déclencheurs
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.triggers.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-1 rounded-lg bg-white border border-white/75 text-[11px] font-medium text-[#161616]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4b5563] hover:text-[var(--primary-text)] cursor-pointer"
                    >
                      <span>{isExpanded ? 'Masquer les détails' : 'Voir les indicateurs'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleApply(item)}
                      className={`h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                        item.applied
                          ? 'bg-[var(--primary-soft)] text-[var(--primary-text)] hover:bg-[#d7f0de]'
                          : 'btn-primary-glass shadow-[0_3px_10px_rgba(6,78,43,0.18)]'
                      }`}
                    >
                      {item.applied && <CheckCircle2 size={14} />}
                      <span>{item.applied ? 'Effectué' : item.actionLabel}</span>
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </main>
  )
}
