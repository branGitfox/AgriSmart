import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  Sprout,
  Droplets,
  Search,
  Plus,
  Map as MapIcon,
  LayoutGrid,
  CheckCircle2,
  Calendar,
  Layers,
  AlertTriangle,
  Trash2,
  X,
  ArrowUpRight,
  Clock,
  SlidersHorizontal,
} from 'lucide-react'
import {
  CARD,
  INITIAL_PARCELS,
  MOUILA_CENTER,
  humColor,
  type ParcelItem,
  type Tone,
} from '../../components/ui/agriShared'
import { Pill } from '../../components/ui/UiPrimitives'
import MapCard from '../../components/ui/MapCard'
import { createPlotSchema } from '../../helpers/formSchemas'
import type { CreatePlotFormValues } from '../../types/forms'

type StatusFilter = 'all' | 'green' | 'red' | 'blue'
type ViewMode = 'grid' | 'map'

const FILTER_OPTIONS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'red', label: 'À irriguer' },
  { id: 'blue', label: 'À surveiller' },
  { id: 'green', label: 'Optimales' },
]

const SOIL_TYPES = ['Ferrallitique', 'Sableux', 'Argileux', 'Hydromorphe', 'Limoneux']

export default function Plot() {
  const [parcels, setParcels] = useState<ParcelItem[]>(INITIAL_PARCELS)
  const [selectedId, setSelectedId] = useState<string>(INITIAL_PARCELS[0]?.id ?? 'A')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [irrigatingIds, setIrrigatingIds] = useState<Record<string, boolean>>({})
  const [showAddModal, setShowAddModal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePlotFormValues>({
    defaultValues: {
      name: '',
      note: '',
      soil: 'Ferrallitique',
      area: '2,5',
      hum: '45',
      harvest: 'Déc 2026',
    },
    resolver: yupResolver(createPlotSchema),
  })

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200)
  }

  const filteredParcels = useMemo(() => {
    const q = query.trim().toLowerCase()
    return parcels.filter((p) => {
      const matchesFilter = filter === 'all' || p.tone === filter
      const matchesQuery =
        !q || `${p.id} ${p.name} ${p.note} ${p.soil} ${p.status}`.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [parcels, query, filter])

  const selectedParcel = useMemo(
    () => parcels.find((p) => p.id === selectedId) ?? filteredParcels[0] ?? parcels[0] ?? null,
    [parcels, filteredParcels, selectedId]
  )

  const stats = useMemo(() => {
    const totalHa = parcels.reduce((acc, p) => {
      const n = parseFloat(p.area.replace(',', '.'))
      return acc + (Number.isNaN(n) ? 0 : n)
    }, 0)
    const avgHum = parcels.length
      ? Math.round(parcels.reduce((acc, p) => acc + p.hum, 0) / parcels.length)
      : 0
    const alertsCount = parcels.filter((p) => p.tone !== 'green').length
    return { totalHa, avgHum, alertsCount }
  }, [parcels])

  const handleToggleIrrigation = (parcel: ParcelItem) => {
    const next = !irrigatingIds[parcel.id]
    setIrrigatingIds((prev) => ({ ...prev, [parcel.id]: next }))
    if (next && parcel.tone === 'red') {
      setParcels((prev) =>
        prev.map((p) =>
          p.id === parcel.id
            ? { ...p, hum: Math.min(p.hum + 12, 52), status: 'Irrigation active', tone: 'blue', last: "À l'instant" }
            : p
        )
      )
    }
    showToast(
      next
        ? `Irrigation démarrée sur la parcelle ${parcel.id} (${parcel.name}).`
        : `Irrigation arrêtée sur la parcelle ${parcel.id}.`
    )
  }

  const handleAddParcelFromMap = (parcel: ParcelItem) => {
    setParcels((prev) => [...prev, parcel])
    setSelectedId(parcel.id)
    showToast(`Parcelle ${parcel.id} (${parcel.name}) ajoutée.`)
  }

  const handleDeleteParcel = (id: string) => {
    setParcels((prev) => {
      const next = prev.filter((p) => p.id !== id)
      if (selectedId === id && next[0]) setSelectedId(next[0].id)
      return next
    })
    showToast(`Parcelle ${id} supprimée.`)
  }

  const handleCreatePlot = (newPlot: CreatePlotFormValues) => {
    const nextCode = String.fromCharCode(65 + parcels.length)
    const humVal = Math.max(5, Math.min(95, Number(newPlot.hum) || 45))
    const tone: Tone = humVal < 30 ? 'red' : humVal > 60 ? 'blue' : 'green'
    const status = tone === 'red' ? 'À irriguer' : tone === 'blue' ? 'À surveiller (Fort)' : 'Optimal'
    const offset = parcels.length * 0.0012
    const [lat, lng] = MOUILA_CENTER

    const created: ParcelItem = {
      id: nextCode,
      name: newPlot.name.trim(),
      note: newPlot.note.trim() || 'Nouvelle parcelle suivie',
      soil: newPlot.soil,
      area: `${newPlot.area.replace('.', ',')} ha`,
      hum: humVal,
      status,
      tone,
      last: "À l'instant",
      action: tone === 'red',
      harvest: newPlot.harvest.trim() || 'Déc 2026',
      custom: true,
      coords: [
        [lat + offset, lng + offset],
        [lat + offset, lng + 0.0018 + offset],
        [lat - 0.0014 + offset, lng + 0.0018 + offset],
        [lat - 0.0014 + offset, lng + offset],
      ],
    }

    setParcels((prev) => [...prev, created])
    setSelectedId(created.id)
    setShowAddModal(false)
    reset()
    showToast(`Parcelle ${created.id} (${created.name}) créée avec succès.`)
  }

  const weeklyTrend = useMemo(() => {
    if (!selectedParcel) return []
    const base = selectedParcel.hum
    return [
      { day: 'Lun', val: Math.max(12, Math.min(90, base - 6)) },
      { day: 'Mar', val: Math.max(12, Math.min(90, base - 3)) },
      { day: 'Mer', val: Math.max(12, Math.min(90, base + 4)) },
      { day: 'Jeu', val: Math.max(12, Math.min(90, base + 1)) },
      { day: 'Ven', val: Math.max(12, Math.min(90, base - 4)) },
      { day: 'Sam', val: Math.max(12, Math.min(90, base - 2)) },
      { day: 'Auj', val: base },
    ]
  }, [selectedParcel])

  return (
    <main className="px-4 md:px-6 pt-5 md:pt-6 pb-10">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-5 right-5 z-[80] flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[var(--primary)] text-white text-xs font-semibold shadow-xl border border-white/15"
          >
            <CheckCircle2 size={16} className="text-[var(--primary-text)] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* En-tête */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-[28px] font-bold tracking-tight text-[#161616]">
            Mes parcelles
          </h1>
          <p className="text-sm text-[#4b5563] mt-1">
            Suivi parcellaire, humidité du sol et pilotage de l&apos;irrigation en temps réel
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-white/75 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[var(--primary)] text-white'
                  : 'text-[#374151] hover:bg-[var(--primary-soft)]'
              }`}
            >
              <LayoutGrid size={14} />
              <span>Parcelles</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[var(--primary)] text-white'
                  : 'text-[#374151] hover:bg-[var(--primary-soft)]'
              }`}
            >
              <MapIcon size={14} />
              <span>Carte satellite</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[var(--primary)] text-white text-[13px] font-semibold shadow-[0_8px_24px_var(--primary-glow)] hover:bg-[var(--primary-hover)] transition-colors cursor-pointer"
          >
            <Plus size={15} />
            <span>Nouvelle parcelle</span>
          </button>
        </div>
      </div>

      {/* KPIs Parcelles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)] grid place-items-center shrink-0">
            <Sprout size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Parcelles
            </p>
            <p className="text-xl font-bold text-[#161616] leading-tight mt-0.5">
              {parcels.length} actives
            </p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)] grid place-items-center shrink-0">
            <Layers size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Surface totale
            </p>
            <p className="text-xl font-bold text-[#161616] leading-tight mt-0.5">
              {stats.totalHa.toFixed(1).replace('.', ',')} ha
            </p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span className="w-10 h-10 rounded-xl bg-[#dbeafe] text-[#0c4a7a] grid place-items-center shrink-0">
            <Droplets size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Humidité moy.
            </p>
            <p className="text-xl font-bold text-[#161616] leading-tight mt-0.5">
              {stats.avgHum} %
            </p>
          </div>
        </div>

        <div className={`${CARD} p-4 flex items-center gap-3.5`}>
          <span
            className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${
              stats.alertsCount > 0 ? 'bg-[#fee2e2] text-[#b91c1c]' : 'bg-[var(--primary-soft)] text-[var(--primary-text)]'
            }`}
          >
            <AlertTriangle size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              À traiter
            </p>
            <p className="text-xl font-bold text-[#161616] leading-tight mt-0.5">
              {stats.alertsCount} {stats.alertsCount > 1 ? 'zones' : 'zone'}
            </p>
          </div>
        </div>
      </div>

      {viewMode === 'map' ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <MapCard
            parcels={parcels}
            onAddParcel={handleAddParcelFromMap}
            onDeleteParcel={handleDeleteParcel}
          />
        </motion.div>
      ) : (
        <>
          {/* Barre de recherche & filtres */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <label className="flex items-center gap-2.5 h-10 px-3.5 rounded-xl bg-white border border-white/75 focus-within:border-[var(--primary-border)] shadow-xs sm:w-72">
              <Search size={15} className="text-[#4b5563] shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher culture, sol, ID..."
                className="w-full bg-transparent outline-none text-[13px] text-[#161616] placeholder:text-[#7c8c84]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#7c8c84] hover:text-[#161616] cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </label>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <SlidersHorizontal size={14} className="text-[#4b5563] mr-1 shrink-0 hidden sm:block" />
              {FILTER_OPTIONS.map((opt) => {
                const count =
                  opt.id === 'all'
                    ? parcels.length
                    : parcels.filter((p) => p.tone === opt.id).length
                const active = filter === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`h-9 px-3 rounded-xl text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--primary)] text-white shadow-[0_4px_14px_var(--primary-glow)]'
                        : 'bg-white text-[#374151] border border-white/70 hover:bg-[var(--primary-soft)]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-[var(--primary-soft)] text-[var(--primary-text)]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Grille Parcelles + Panneau Détail */}
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-4 items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredParcels.length === 0 ? (
                <div className={`${CARD} p-8 text-center md:col-span-2`}>
                  <p className="text-sm font-semibold text-[#161616]">
                    Aucune parcelle ne correspond à votre recherche.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setFilter('all')
                    }}
                    className="mt-3 text-xs font-semibold text-[var(--primary-text)] underline cursor-pointer"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                filteredParcels.map((parcel, idx) => {
                  const isSelected = selectedParcel?.id === parcel.id
                  const isIrrigating = !!irrigatingIds[parcel.id]
                  return (
                    <motion.div
                      key={parcel.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                      onClick={() => setSelectedId(parcel.id)}
                      className={`${CARD} p-5 cursor-pointer relative ${
                        isSelected
                          ? 'ring-2 ring-[var(--primary-border)] border-[var(--primary-border)] bg-white'
                          : 'hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-9 h-9 rounded-xl grid place-items-center text-sm font-bold shrink-0 ${
                              isSelected
                                ? 'bg-[var(--primary)] text-white'
                                : 'bg-[var(--primary-soft)] text-[var(--primary-text)] border border-white/75'
                            }`}
                          >
                            {parcel.id}
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-[15px] font-bold text-[#161616] truncate">
                              {parcel.name}
                            </h3>
                            <p className="text-xs text-[#4b5563] truncate">{parcel.note}</p>
                          </div>
                        </div>
                        <Pill tone={parcel.tone}>{parcel.status}</Pill>
                      </div>

                      {/* Jauge d'humidité */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-medium text-[#4b5563]">Humidité du sol</span>
                          <span className="font-bold text-[#161616]">{parcel.hum} %</span>
                        </div>
                        <div className="h-2 rounded-full bg-black/8 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${parcel.hum}%`,
                              backgroundColor: humColor(parcel.hum),
                            }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-white/70 grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="block text-[10px] uppercase text-[#6e7e76] font-semibold">
                            Surface
                          </span>
                          <span className="font-semibold text-[#161616]">{parcel.area}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#6e7e76] font-semibold">
                            Sol
                          </span>
                          <span className="font-semibold text-[#161616] truncate block">
                            {parcel.soil}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#6e7e76] font-semibold">
                            Récolte
                          </span>
                          <span className="font-semibold text-[#161616]">{parcel.harvest ?? '—'}</span>
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#5b6b62] inline-flex items-center gap-1">
                          <Clock size={11} /> {parcel.last}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleToggleIrrigation(parcel)
                          }}
                          className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            isIrrigating
                              ? 'bg-[#dbeafe] text-[#0c4a7a]'
                              : parcel.tone === 'red'
                              ? 'btn-primary-glass'
                              : 'bg-white/60 text-[var(--primary-text)] hover:bg-[var(--primary-soft)]'
                          }`}
                        >
                          <Droplets size={11} />
                          <span>{isIrrigating ? 'En cours' : 'Irriguer'}</span>
                        </button>
                      </div>
                    </motion.div>
                  )
                })
              )}
            </div>

            {/* Panneau d'inspection détaillé */}
            {selectedParcel && (
              <motion.aside
                key={selectedParcel.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className={`${CARD} p-5 md:p-6 xl:sticky xl:top-24`}
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/70">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[var(--primary)] text-white text-base font-bold grid place-items-center shrink-0">
                      {selectedParcel.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-lg font-bold text-[#161616]">{selectedParcel.name}</h2>
                        <Pill tone={selectedParcel.tone}>{selectedParcel.status}</Pill>
                      </div>
                      <p className="text-xs text-[#4b5563] mt-0.5">{selectedParcel.note}</p>
                    </div>
                  </div>

                  {selectedParcel.custom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteParcel(selectedParcel.id)}
                      title="Supprimer cette parcelle"
                      className="p-2 rounded-lg text-[#b91c1c] hover:bg-[#fee2e2] transition-colors cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                {/* Caractéristiques clés */}
                <div className="grid grid-cols-2 gap-3 my-4">
                  <div className="p-3 rounded-xl bg-white/55 border border-white/70">
                    <span className="text-[11px] font-semibold uppercase text-[#4b5563]">
                      Superficie
                    </span>
                    <p className="text-base font-bold text-[#161616] mt-0.5">
                      {selectedParcel.area}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/55 border border-white/70">
                    <span className="text-[11px] font-semibold uppercase text-[#4b5563]">
                      Type de sol
                    </span>
                    <p className="text-base font-bold text-[#161616] mt-0.5">
                      {selectedParcel.soil}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/55 border border-white/70">
                    <span className="text-[11px] font-semibold uppercase text-[#4b5563]">
                      Humidité actuelle
                    </span>
                    <p className="text-base font-bold text-[#161616] mt-0.5">
                      {selectedParcel.hum} %
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/55 border border-white/70">
                    <span className="text-[11px] font-semibold uppercase text-[#4b5563] flex items-center gap-1">
                      <Calendar size={11} /> Récolte estimée
                    </span>
                    <p className="text-base font-bold text-[#161616] mt-0.5">
                      {selectedParcel.harvest ?? 'À définir'}
                    </p>
                  </div>
                </div>

                {/* Tendance humidité 7 jours */}
                <div className="p-4 rounded-xl bg-white/55 border border-white/70 mb-4">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-[#161616]">Tendance hydrique (7 jours)</span>
                    <span className="text-[#4b5563]">Seuil min : 30 %</span>
                  </div>
                  <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
                    {weeklyTrend.map((d) => (
                      <div key={d.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="w-full max-w-[22px] rounded-t-md bg-black/8 relative flex items-end h-16 overflow-hidden">
                          <div
                            className="w-full rounded-t-md transition-all duration-300"
                            style={{
                              height: `${d.val}%`,
                              backgroundColor: humColor(d.val),
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-[#4b5563]">{d.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions rapides */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleIrrigation(selectedParcel)}
                    className={`flex-1 h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      irrigatingIds[selectedParcel.id]
                        ? 'bg-[#dbeafe] text-[#0c4a7a]'
                        : 'btn-primary-glass'
                    }`}
                  >
                    <Droplets size={14} />
                    <span>
                      {irrigatingIds[selectedParcel.id]
                        ? 'Arrêter l’irrigation'
                        : 'Lancer une irrigation'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode('map')}
                    className="h-10 px-4 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[var(--primary-text)] hover:bg-[var(--primary-soft)] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Voir sur la carte</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </motion.aside>
            )}
          </div>
        </>
      )}

      {/* Modal création rapide de parcelle */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmit(handleCreatePlot)}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-white/75"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-[#161616]">Ajouter une parcelle</h2>
                  <p className="text-xs text-[#4b5563]">
                    Renseignez les informations de la zone cultivée
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="p-1.5 rounded-lg text-[#4b5563] hover:bg-white/60 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Culture principale
                  </label>
                  <input
                    id="plot-name"
                    placeholder="Ex : Tomates maraîchères"
                    {...register('name')}
                    aria-invalid={!!errors.name}
                    className="w-full h-10 px-3.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[var(--primary-border)]"
                  />
                  {errors.name && <p role="alert" className="mt-1 text-[11px] text-red-600">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Variété / Note
                  </label>
                  <input
                    id="plot-note"
                    placeholder="Ex : Plantation sous paillage"
                    {...register('note')}
                    className="w-full h-10 px-3.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[var(--primary-border)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Surface (ha)
                    </label>
                    <input
                      type="text"
                      {...register('area')}
                      aria-invalid={!!errors.area}
                      className="w-full h-10 px-3.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[var(--primary-border)]"
                    />
                    {errors.area && <p role="alert" className="mt-1 text-[11px] text-red-600">{errors.area.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Type de sol
                    </label>
                    <select
                      {...register('soil')}
                      aria-invalid={!!errors.soil}
                      className="w-full h-10 px-3 rounded-xl border border-black/10 text-sm bg-white outline-none focus:border-[var(--primary-border)]"
                    >
                      {SOIL_TYPES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.soil && <p role="alert" className="mt-1 text-[11px] text-red-600">{errors.soil.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Humidité initiale (%)
                    </label>
                    <input
                      min={5}
                      max={95}
                      type="number"
                      {...register('hum')}
                      aria-invalid={!!errors.hum}
                      className="w-full h-10 px-3.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[var(--primary-border)]"
                    />
                    {errors.hum && <p role="alert" className="mt-1 text-[11px] text-red-600">{errors.hum.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Récolte prévue
                    </label>
                    <input
                      {...register('harvest')}
                      className="w-full h-10 px-3.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[var(--primary-border)]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="h-10 px-4 rounded-xl text-xs font-semibold text-[#4b5563] hover:bg-white/60 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[var(--primary-hover)] cursor-pointer"
                >
                  Créer la parcelle
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
