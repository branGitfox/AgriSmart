import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Radio,
  Droplets,
  Thermometer,
  FlaskConical,
  Zap,
  Download,
  RefreshCw,
  CheckCircle2,
  Search,
  X,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { CARD, INITIAL_PARCELS, type PeriodKey, type Tone } from '../../components/ui/agriShared'
import { Pill } from '../../components/ui/UiPrimitives'
import WaterChart from '../../components/ui/WaterChart'

type MeasureType = 'all' | 'humidity' | 'temperature' | 'npk' | 'rain'

interface SensorReading {
  id: string
  sensor: string
  parcelId: string
  parcelName: string
  type: Exclude<MeasureType, 'all'>
  label: string
  value: string
  threshold: string
  status: string
  tone: Tone
  time: string
}

const TEMP_SERIES: Record<PeriodKey, { d: string; soilTemp: number; et0: number }[]> = {
  '24h': [
    { d: '00h', soilTemp: 23.4, et0: 0.4 },
    { d: '04h', soilTemp: 22.8, et0: 0.3 },
    { d: '08h', soilTemp: 24.5, et0: 1.8 },
    { d: '12h', soilTemp: 28.9, et0: 4.2 },
    { d: '16h', soilTemp: 29.4, et0: 3.9 },
    { d: '20h', soilTemp: 25.6, et0: 1.1 },
  ],
  '7 jours': [
    { d: 'Lun', soilTemp: 25.8, et0: 3.4 },
    { d: 'Mar', soilTemp: 26.2, et0: 3.8 },
    { d: 'Mer', soilTemp: 24.9, et0: 2.9 },
    { d: 'Jeu', soilTemp: 27.1, et0: 4.3 },
    { d: 'Ven', soilTemp: 27.6, et0: 4.6 },
    { d: 'Sam', soilTemp: 26.4, et0: 3.7 },
    { d: 'Dim', soilTemp: 25.9, et0: 3.5 },
  ],
  '30 jours': [
    { d: 'Sem 1', soilTemp: 25.2, et0: 3.2 },
    { d: 'Sem 2', soilTemp: 26.0, et0: 3.7 },
    { d: 'Sem 3', soilTemp: 26.8, et0: 4.1 },
    { d: 'Sem 4', soilTemp: 26.3, et0: 3.8 },
  ],
}

const SOIL_CHEMISTRY = [
  { id: 'A', name: 'Manioc', ph: 5.9, ec: 1.24, n: 68, p: 42, k: 74, temp: '27,4 °C', tone: 'red' as Tone },
  { id: 'B', name: 'Maïs doux', ph: 6.4, ec: 1.48, n: 82, p: 64, k: 78, temp: '26,1 °C', tone: 'green' as Tone },
  { id: 'C', name: 'Banane plantain', ph: 6.2, ec: 1.56, n: 76, p: 58, k: 88, temp: '25,4 °C', tone: 'blue' as Tone },
  { id: 'D', name: 'Riz pluvial', ph: 6.5, ec: 1.41, n: 79, p: 61, k: 71, temp: '25,8 °C', tone: 'green' as Tone },
]

const INITIAL_READINGS: SensorReading[] = [
  { id: 'MES-108', sensor: 'Sonde S1', parcelId: 'A', parcelName: 'Manioc', type: 'humidity', label: 'Humidité 20 cm', value: '24 %', threshold: '35 – 60 %', status: 'Bas', tone: 'red', time: "Aujourd'hui, 10:15" },
  { id: 'MES-107', sensor: 'Sonde S1', parcelId: 'A', parcelName: 'Manioc', type: 'temperature', label: 'Température sol', value: '27,4 °C', threshold: '20 – 28 °C', status: 'Normal', tone: 'green', time: "Aujourd'hui, 10:15" },
  { id: 'MES-106', sensor: 'Sonde S2', parcelId: 'B', parcelName: 'Maïs doux', type: 'humidity', label: 'Humidité 20 cm', value: '48 %', threshold: '35 – 60 %', status: 'Optimal', tone: 'green', time: "Aujourd'hui, 10:12" },
  { id: 'MES-105', sensor: 'Sonde S2', parcelId: 'B', parcelName: 'Maïs doux', type: 'npk', label: 'Conductivité EC / pH', value: '1,48 mS · pH 6,4', threshold: 'pH 6,0 – 7,0', status: 'Optimal', tone: 'green', time: "Aujourd'hui, 10:05" },
  { id: 'MES-104', sensor: 'Sonde S4', parcelId: 'C', parcelName: 'Banane plantain', type: 'humidity', label: 'Humidité 20 cm', value: '62 %', threshold: '35 – 60 %', status: 'Élevé', tone: 'blue', time: "Aujourd'hui, 09:55" },
  { id: 'MES-103', sensor: 'Station M1', parcelId: 'C', parcelName: 'Banane plantain', type: 'rain', label: 'Pluviométrie cumulée', value: '14,2 mm', threshold: '< 25 mm/24h', status: 'Normal', tone: 'green', time: "Aujourd'hui, 09:50" },
  { id: 'MES-102', sensor: 'Sonde S3', parcelId: 'D', parcelName: 'Riz pluvial', type: 'humidity', label: 'Humidité 20 cm', value: '55 %', threshold: '45 – 70 %', status: 'Optimal', tone: 'green', time: "Aujourd'hui, 09:40" },
  { id: 'MES-101', sensor: 'Sonde S3', parcelId: 'D', parcelName: 'Riz pluvial', type: 'npk', label: 'Azote disponible (N)', value: '79 mg/kg', threshold: '60 – 95 mg/kg', status: 'Optimal', tone: 'green', time: "Aujourd'hui, 09:30" },
]

const TYPE_FILTERS: { id: MeasureType; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'humidity', label: 'Humidité' },
  { id: 'temperature', label: 'Température' },
  { id: 'npk', label: 'pH & NPK' },
  { id: 'rain', label: 'Pluviométrie' },
]

function ClimateTip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: { d: string; soilTemp: number; et0: number } }[]
}) {
  if (!active || !payload?.length) return null
  const p = payload[0].payload
  return (
    <div className="bg-[#0e2418]/95 backdrop-blur-md text-white rounded-xl px-3.5 py-2.5 text-xs shadow-xl border border-white/10">
      <div className="font-semibold text-[#86efac] mb-1">{p.d}</div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-white/75">Temp. sol :</span>
        <b>{p.soilTemp} °C</b>
      </div>
      <div className="flex items-center justify-between gap-4 mt-0.5">
        <span className="text-white/75">ET0 (évapo.) :</span>
        <b className="text-[#fcd34d]">{p.et0} mm/j</b>
      </div>
    </div>
  )
}

export default function Data() {
  const [period, setPeriod] = useState<PeriodKey>('7 jours')
  const [parcelFilter, setParcelFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<MeasureType>('all')
  const [query, setQuery] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200)
  }

  const filteredReadings = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INITIAL_READINGS.filter((r) => {
      const matchParcel = parcelFilter === 'all' || r.parcelId === parcelFilter
      const matchType = typeFilter === 'all' || r.type === typeFilter
      const matchQuery =
        !q ||
        `${r.id} ${r.sensor} ${r.parcelName} ${r.label} ${r.value}`.toLowerCase().includes(q)
      return matchParcel && matchType && matchQuery
    })
  }, [parcelFilter, typeFilter, query])

  const filteredChemistry = useMemo(
    () =>
      parcelFilter === 'all'
        ? SOIL_CHEMISTRY
        : SOIL_CHEMISTRY.filter((c) => c.id === parcelFilter),
    [parcelFilter]
  )

  const handleRefresh = () => {
    if (refreshing) return
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      showToast('Flux télémétrique synchronisé (8/8 capteurs).')
    }, 700)
  }

  const handleExportCsv = () => {
    const header = 'ID,Capteur,Parcelle,Culture,Mesure,Valeur,Seuil,Statut,Horodatage'
    const rows = filteredReadings.map(
      (r) =>
        `"${r.id}","${r.sensor}","${r.parcelId}","${r.parcelName}","${r.label}","${r.value}","${r.threshold}","${r.status}","${r.time}"`
    )
    const csv = [header, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agrismart-mesures-${period.replace(/\s+/g, '-')}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast(`${filteredReadings.length} relevés exportés en CSV.`)
  }

  const avgHum = useMemo(() => {
    const list =
      parcelFilter === 'all'
        ? INITIAL_PARCELS
        : INITIAL_PARCELS.filter((p) => p.id === parcelFilter)
    return list.length
      ? Math.round(list.reduce((sum, p) => sum + p.hum, 0) / list.length)
      : 0
  }, [parcelFilter])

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

      {/* En-tête */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl md:text-[28px] font-bold tracking-tight text-[#161616]">
              Données &amp; mesures
            </h1>
            <Pill tone="green">
              <Radio size={11} /> Flux LoRaWAN actif
            </Pill>
          </div>
          <p className="text-sm text-[#4b5563] mt-1">
            Télémétrie capacitive des sols, paramètres physico-chimiques et évapotranspiration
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

          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-white/75">
            {(['24h', '7 jours', '30 jours'] as PeriodKey[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`h-8 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  period === p ? 'bg-[var(--primary)] text-[#161616]' : 'text-[#374151] hover:bg-[var(--primary-soft)]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="h-10 px-3.5 rounded-xl bg-white border border-white/75 text-[13px] font-semibold text-[var(--primary-text)] hover:bg-[var(--primary-soft)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Actualiser</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="h-10 px-4 rounded-xl bg-[var(--primary)] text-[#161616] text-[13px] font-semibold hover:bg-[var(--primary-hover)] inline-flex items-center gap-1.5 shadow-[0_8px_24px_var(--primary-glow)] transition-colors cursor-pointer"
          >
            <Download size={14} />
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      {/* KPIs Mesures */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        <div className={`${CARD} p-4`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Humidité sol
            </span>
            <Droplets size={17} className="text-[#0c4a7a]" />
          </div>
          <p className="text-2xl font-bold text-[#161616] mt-2">{avgHum} %</p>
          <p className="text-[11px] text-[var(--primary-text)] font-semibold mt-1 inline-flex items-center gap-0.5">
            <ArrowUpRight size={12} /> +2,4 % vs {period}
          </p>
        </div>

        <div className={`${CARD} p-4`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Temp. sol (20 cm)
            </span>
            <Thermometer size={17} className="text-[#b45309]" />
          </div>
          <p className="text-2xl font-bold text-[#161616] mt-2">26,2 °C</p>
          <p className="text-[11px] text-[#4b5563] font-medium mt-1 inline-flex items-center gap-0.5">
            <ArrowDownRight size={12} className="text-[var(--primary-text)]" /> -0,6 °C ce matin
          </p>
        </div>

        <div className={`${CARD} p-4`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              pH moyen
            </span>
            <FlaskConical size={17} className="text-[var(--primary-text)]" />
          </div>
          <p className="text-2xl font-bold text-[#161616] mt-2">6,25</p>
          <p className="text-[11px] text-[var(--primary-text)] font-semibold mt-1">
            Plage optimale (6,0 – 7,0)
          </p>
        </div>

        <div className={`${CARD} p-4`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">
              Conductivité EC
            </span>
            <Zap size={17} className="text-[var(--primary-text)]" />
          </div>
          <p className="text-2xl font-bold text-[#161616] mt-2">1,42 mS/cm</p>
          <p className="text-[11px] text-[#4b5563] font-medium mt-1">
            Minéralisation équilibrée
          </p>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-6">
        <WaterChart period={period} />

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18 }}
          className={`${CARD} p-6 flex flex-col`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="m-0 text-xl font-semibold leading-snug text-[#161616]">
                Température du sol &amp; Évapotranspiration
              </h3>
              <p className="mt-1 text-[13px] text-[#4b5563]">
                Suivi thermique racinaire (°C) et perte hydrique estimée ET0 (mm/j)
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fef3c7] text-[#92400e]">
                <span className="w-2 h-2 rounded-full bg-[#d97706]" /> Temp. sol
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--primary-soft)] text-[var(--primary-text)]">
                <span className="w-2 h-2 rounded-full bg-[#65a30d]" /> ET0
              </span>
            </div>
          </div>

          <div className="h-[250px] mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={TEMP_SERIES[period]}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d97706" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#d97706" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ece7" vertical={false} />
                <XAxis dataKey="d" tick={{ fontSize: 11, fill: '#4b5a52' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4b5a52' }} axisLine={false} tickLine={false} />
                <Tooltip content={<ClimateTip />} />
                <Area
                  type="monotone"
                  dataKey="soilTemp"
                  stroke="#d97706"
                  strokeWidth={2.5}
                  fill="url(#tempGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="et0"
                  stroke="#65a30d"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

      {/* Profil physico-chimique NPK / pH */}
      <section className={`${CARD} p-5 md:p-6 mb-6`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-[#161616]">
              Profil physico-chimique par parcelle (NPK · pH · EC)
            </h2>
            <p className="text-xs text-[#4b5563] mt-0.5">
              Concentrations mesurées en mg/kg et équilibre acido-basique
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
          {filteredChemistry.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-xl border border-white/70 bg-white/55"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[var(--primary)] text-[#161616] text-xs font-bold grid place-items-center shrink-0">
                    {c.id}
                  </span>
                  <span className="text-sm font-bold text-[#161616] truncate">{c.name}</span>
                </div>
                <Pill tone={c.tone}>pH {c.ph}</Pill>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                {[
                  { label: 'Azote (N)', val: c.n, color: '#65a30d' },
                  { label: 'Phosphore (P)', val: c.p, color: '#0284c7' },
                  { label: 'Potassium (K)', val: c.k, color: '#d97706' },
                ].map((n) => (
                  <div key={n.label}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#4b5563] font-medium">{n.label}</span>
                      <span className="font-bold text-[#161616]">{n.val} mg/kg</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/8 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${Math.min(100, n.val)}%`, backgroundColor: n.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/70 flex items-center justify-between text-[11px] text-[#4b5563]">
                <span>EC : {c.ec} mS/cm</span>
                <span>Sol : {c.temp}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Journal brut des mesures */}
      <section className={`${CARD} p-5 md:p-6`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-base font-bold text-[#161616]">Journal des relevés capteurs</h2>
            <p className="text-xs text-[#4b5563] mt-0.5">
              Historique horodaté des dernières trames reçues
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label className="flex items-center gap-2 h-9 px-3 rounded-xl bg-white/60 border border-transparent focus-within:border-[var(--primary-border)] sm:w-56">
              <Search size={14} className="text-[#4b5563] shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrer sonde, mesure..."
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

            <div className="flex items-center gap-1 overflow-x-auto">
              {TYPE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTypeFilter(f.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    typeFilter === f.id
                      ? 'bg-[var(--primary)] text-[#161616]'
                      : 'bg-white/55 text-[#374151] hover:bg-[var(--primary-soft)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-white/60 text-[11px] font-semibold uppercase tracking-wide text-[#36413b]">
                <th className="px-4 py-3 rounded-l-xl">ID / Capteur</th>
                <th className="px-4 py-3">Parcelle</th>
                <th className="px-4 py-3">Paramètre</th>
                <th className="px-4 py-3">Valeur</th>
                <th className="px-4 py-3">Seuil cible</th>
                <th className="px-4 py-3">État</th>
                <th className="px-4 py-3 rounded-r-xl">Horodatage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] text-[13px]">
              {filteredReadings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-xs text-[#4b5563]">
                    Aucun relevé ne correspond aux filtres sélectionnés.
                  </td>
                </tr>
              ) : (
                filteredReadings.map((r) => (
                  <tr key={r.id} className="hover:bg-white/55 transition-colors">
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-[var(--primary-text)]">{r.id}</span>
                      <span className="block text-[11px] text-[#4b5563]">{r.sensor}</span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#161616]">
                      {r.parcelId} · {r.parcelName}
                    </td>
                    <td className="px-4 py-3.5 text-[#374151]">{r.label}</td>
                    <td className="px-4 py-3.5 font-bold text-[#161616]">{r.value}</td>
                    <td className="px-4 py-3.5 text-xs text-[#4b5563]">{r.threshold}</td>
                    <td className="px-4 py-3.5">
                      <Pill tone={r.tone}>{r.status}</Pill>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4b5563]">{r.time}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
