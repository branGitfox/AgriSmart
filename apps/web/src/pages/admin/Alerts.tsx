import { useState } from 'react'
import {
  AlertTriangle,
  BellRing,
  Check,
  CheckCheck,
  CloudRain,
  Droplets,
  ThermometerSun,
  Wind,
} from 'lucide-react'
import { CARD } from '../../components/ui/agriShared'
import { Pill } from '../../components/ui/UiPrimitives'

const INITIAL_ALERTS = [
  {
    id: 'ALT-01',
    title: 'Humidité du sol sous le seuil',
    description: 'La parcelle A (Manioc) est à 24 % d’humidité, sous le seuil recommandé de 30 %.',
    parcel: 'Parcelle A · Manioc',
    time: 'Aujourd’hui, 14:32',
    severity: 'Critique',
    icon: Droplets,
    resolved: false,
  },
  {
    id: 'ALT-02',
    title: 'Averse prévue — irrigation à reporter',
    description: 'Des précipitations de 14 à 18 mm sont prévues sur la parcelle C en fin de journée.',
    parcel: 'Parcelle C · Banane plantain',
    time: 'Aujourd’hui, 13:58',
    severity: 'Attention',
    icon: CloudRain,
    resolved: false,
  },
  {
    id: 'ALT-03',
    title: 'Risque de rafales de vent',
    description: 'Le vent pourrait dépasser 35 km/h. Vérifiez les jeunes plants et les équipements légers.',
    parcel: 'Exploitation · Mouila',
    time: 'Aujourd’hui, 11:10',
    severity: 'Information',
    icon: Wind,
    resolved: false,
  },
  {
    id: 'ALT-04',
    title: 'Température du sol élevée',
    description: 'La température mesurée atteint 31 °C sur la parcelle B.',
    parcel: 'Parcelle B · Maïs doux',
    time: 'Hier, 16:45',
    severity: 'Résolue',
    icon: ThermometerSun,
    resolved: true,
  },
]

export default function Alerts() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS)
  const [filter, setFilter] = useState('Toutes')

  const activeAlerts = alerts.filter((alert) => !alert.resolved)
  const criticalAlerts = activeAlerts.filter((alert) => alert.severity === 'Critique').length
  const visibleAlerts = alerts.filter((alert) => {
    if (filter === 'Actives') return !alert.resolved
    if (filter === 'Résolues') return alert.resolved
    return true
  })

  const resolveAlert = (id: string) => {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === id ? { ...alert, resolved: true, severity: 'Résolue' } : alert
      )
    )
  }

  const resolveAll = () => {
    setAlerts((current) =>
      current.map((alert) => ({ ...alert, resolved: true, severity: 'Résolue' }))
    )
  }

  return (
    <main className="px-4 pb-10 pt-5 md:px-6 md:pt-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#161616] md:text-[28px]">Alertes</h1>
            <Pill tone={criticalAlerts ? 'red' : 'green'}>
              <BellRing size={12} />
              {activeAlerts.length} active{activeAlerts.length === 1 ? '' : 's'}
            </Pill>
          </div>
          <p className="mt-1 text-sm text-[#4b5563]">
            Suivez les événements qui demandent votre attention sur l’exploitation.
          </p>
        </div>
        <button
          type="button"
          onClick={resolveAll}
          disabled={!activeAlerts.length}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={15} />
          Tout marquer comme traité
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <div className={`${CARD} p-4`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">Alertes actives</p>
          <p className="mt-2 text-2xl font-bold text-[#161616]">{activeAlerts.length}</p>
        </div>
        <div className={`${CARD} p-4`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">Priorité critique</p>
          <p className="mt-2 text-2xl font-bold text-red-700">{criticalAlerts}</p>
        </div>
        <div className={`${CARD} p-4`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4b5563]">Traitées</p>
          <p className="mt-2 text-2xl font-bold text-[var(--primary-text)]">
            {alerts.filter((alert) => alert.resolved).length}
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {['Toutes', 'Actives', 'Résolues'].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
              filter === option
                ? 'bg-[var(--primary)] text-white'
                : 'border border-white/70 bg-white text-[#374151] hover:bg-[var(--primary-soft)]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {visibleAlerts.map((alert) => {
          const Icon = alert.icon
          const tone =
            alert.severity === 'Critique' ? 'red' : alert.severity === 'Résolue' ? 'green' : 'blue'

          return (
            <article key={alert.id} className={`${CARD} flex flex-col gap-4 p-5 sm:flex-row sm:items-start`}>
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                  alert.severity === 'Critique'
                    ? 'bg-red-500/10 text-red-700'
                    : alert.resolved
                      ? 'bg-[var(--primary-soft)] text-[var(--primary-text)]'
                      : 'bg-sky-500/10 text-sky-700'
                }`}
              >
                <Icon size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-[#161616]">{alert.title}</h2>
                  <Pill tone={tone}>{alert.severity}</Pill>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">{alert.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6b7280]">
                  <span>{alert.parcel}</span>
                  <span>{alert.time}</span>
                </div>
              </div>
              {alert.resolved ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-text)]">
                  <Check size={14} /> Traitée
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => resolveAlert(alert.id)}
                  aria-label={`Marquer « ${alert.title} » comme traitée`}
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--primary-border)] bg-white/70 px-3 text-xs font-semibold text-[var(--primary-text)] transition-colors hover:bg-[var(--primary-soft)]"
                >
                  <Check size={14} />
                  Traiter
                </button>
              )}
            </article>
          )
        })}
        {!visibleAlerts.length && (
          <div className={`${CARD} flex flex-col items-center py-12 text-center`}>
            <AlertTriangle className="h-8 w-8 text-[var(--primary-text)]" />
            <p className="mt-3 text-sm font-semibold text-[#161616]">Aucune alerte dans cette vue</p>
          </div>
        )}
      </div>
    </main>
  )
}
