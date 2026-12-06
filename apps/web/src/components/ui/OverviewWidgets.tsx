import { motion } from 'framer-motion'

import {
   Droplet, FlaskConical, LayoutGrid, Lightbulb, Maximize, RefreshCw, Scan, Target, Thermometer, Wind,
} from 'lucide-react'
import { CARD, FERT_COLORS, type ParcelItem, type PeriodKey } from './agriShared'
import { KpiCard, Pill, Toggle } from './UiPrimitives'
import { dynamicWeatherIcon, dynamicWeatherText } from '../../helpers/meteo.helper'

export function OverviewTopBar({
  sync,
  period,
  onPeriodChange,
  loading,
  onRefresh,
}: {
  sync: string
  period: PeriodKey
  onPeriodChange: (p: PeriodKey) => void
  loading: boolean
  onRefresh: () => void
}) {


  return (
    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
      <div>
        <h1 className="m-0 mb-2 text-2xl md:text-[28px] font-bold tracking-[-0.03em] leading-snug text-[#161616]">
          Vue d&apos;ensemble agro-climatique
        </h1>
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--primary-soft-strong)] text-white border border-[var(--primary-border)]">
            <span className="w-2 h-2 rounded-full bg-[#65a30d] animate-pulse" />
            Télémétrie capteurs en direct
          </span>
          <span className="text-sm text-[#4b5a52]">
            Exploitation Kango-Mouila &nbsp;•&nbsp; Région de la Ngounié, Gabon
          </span>
        </div>
        <p className="m-0 text-xs font-semibold text-[var(--primary-text)]">
          Dernière synchro télémétrique : {sync}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-1 w-full sm:w-auto">
        <div className="relative flex p-1 rounded-full glass-chip">
          {(['24h', '7 jours', '30 jours'] as PeriodKey[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPeriodChange(p)}
              className={`relative z-10 px-3.5 h-8 rounded-full text-[13px] transition-colors cursor-pointer ${
                period === p ? 'font-semibold text-[#161616]' : 'font-medium text-[#4b5a52] hover:text-[#161616]'
              }`}
            >
              {period === p && (
                <motion.span
                  layoutId="period-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-[var(--primary)] rounded-full shadow-[0_2px_10px_var(--primary-glow)] -z-10"
                />
              )}
              {p}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="btn-primary-glass inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-semibold cursor-pointer active:scale-95 disabled:opacity-80 disabled:cursor-progress"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Actualiser les mesures
        </button>
      </div>
    </div>
  )
}

export function KpiGrid({ parcels }: { parcels: ParcelItem[] }) {
  const footRow = 'flex justify-between gap-2 text-[13px] leading-[18px] text-[#4b5a52]'

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <KpiCard  
        label="Parcelles actives"
        icon={LayoutGrid}
        delay={0}
        foot={
          <div className={footRow}>
            <b className="font-medium">Sous télémétrie LoRaWAN</b>
            <b className="font-semibold text-[var(--primary-text)]">100% connectées</b>
          </div>
        }
      >
        <div className="flex items-center gap-2 text-[32px] font-bold leading-10 tracking-[-1px] text-[#161616]">
          {String(parcels.length + 4).padStart(2, '0')} <Pill tone="green">+1 ce mois</Pill>
        </div>
      </KpiCard>

      <KpiCard
        label="Surface exploitée"
        icon={Maximize}
        delay={0.05}
        foot={
          <div className={footRow}>
            <b className="font-medium">Structure parcellaire</b>
            <b className="font-medium">3 zones agro-climatiques</b>
          </div>
        }
      >
        <div className="flex items-baseline gap-1.5 text-[32px] font-bold leading-10 tracking-[-1px] text-[#1c2b24]">
          12,5 <span className="text-base font-medium tracking-normal text-[#374740]">ha</span>
        </div>
      </KpiCard>

      <KpiCard
        label="Humidité moyenne sol"
        icon={Droplet}
        delay={0.1}
        foot={
          <>
            <div className="h-1.5 my-1.5 rounded-full overflow-hidden bg-black/8">
              <motion.i
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="block h-full rounded-full bg-[#65a30d]"
              />
            </div>
            <div className="flex justify-between gap-2 text-[11px] font-semibold text-[#4b5a52]">
              <span>Seuil critique 30%</span>
              <span className="text-[var(--primary-text)]">Optimum 45-60%</span>
            </div>
          </>
        }
      >
        <div className="flex items-baseline gap-1.5 text-[32px] font-bold leading-10 tracking-[-1px] text-[#161616]">
          42 <small className="text-lg font-medium tracking-normal text-[#4b5a52]">%</small>
          <span className="text-[11px] font-semibold tracking-normal text-[#374740]">/ Cible 50%</span>
        </div>
      </KpiCard>

      <KpiCard
        label="Attention requise"
        icon={Target}
        red
        delay={0.15}
        foot={
          <div className={footRow}>
            <b className="font-medium">Parcelles A &amp; C</b>
            <b className="font-medium text-[#b91c1c]">Irrigation conseillée</b>
          </div>
        }
      >
        <div className="flex items-center gap-2 text-[32px] font-bold leading-10 tracking-[-1px] text-[#b91c1c]">
          02 <Pill tone="red">Stress hydrique</Pill>
        </div>
      </KpiCard>
    </div>
  )
}

export function WeatherCard({current}:MeteoResponse) {
  const weatherText = dynamicWeatherText(
    current.temperature_2m,
    current.wind_speed_10m,
    current.relative_humidity_2m
  )

  return (
    <section className={`${CARD} p-6 grid grid-cols-1 md:grid-cols-[1fr_224px] gap-4 items-center min-h-[172px]`}>
      <div>
        <h3 className="m-0 mb-4 text-xl font-semibold text-[#161616]">{weatherText}</h3>
        <div className="flex items-center gap-4">
          <span className="relative w-16 h-16 rounded-2xl grid place-items-center shrink-0 ">
          
            <img
              src={dynamicWeatherIcon(current.temperature_2m, current.wind_speed_10m, current.relative_humidity_2m)}
              alt={weatherText}
            />
          
          </span>
          <div>
              <div className="text-[32px] font-semibold leading-9 tracking-[-1px]">
        {new Date(current.time).toLocaleDateString("fr-FR", { day: "2-digit" })}
        <small className="text-[20px] font-normal tracking-normal text-[#374740]">
          {" "}{new Date(current.time).toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric"
          })}
        </small>
      </div>
            <p className="m-0 text-sm text-[#4b5a52]">Mouila, Ngounié</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {(
          [
            [Thermometer, 'Température', current.temperature_2m+' °C'],
            [Wind, 'Vent', current.wind_speed_10m+' m/s'],
            [Droplet, 'Humidité', current.relative_humidity_2m+' %'],
          ] as const
        ).map(([Ic, l, v]) => (
          <div key={l} className="flex items-center gap-2.5 h-9 px-3.5 rounded-xl bg-white/55 border border-white/70 text-[13px]">
            <Ic size={14} className="text-[#0284c7]" /> {l} <b className="ml-auto text-sm font-semibold kpi-num">{v}</b>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HealthAndZones() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className={`${CARD} p-5 min-h-[132px] flex flex-col justify-between`}>
        <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[#161616]">
          <span className="w-8 h-8 rounded-full grid place-items-center bg-[var(--primary-soft)] text-[var(--primary-text)] border border-[var(--primary-border)]">
            <Lightbulb size={16} />
          </span>
          Santé Végétale
        </div>
        <div className="flex items-baseline gap-2 mt-3 kpi-num">
          <span className="text-[32px] font-bold tracking-[-1px] text-[#161616]">95%</span>
          <span className="text-[13px] font-semibold text-[var(--primary-text)]">Excellent</span>
        </div>
      </div>

      <div className={`${CARD} p-5 min-h-[132px] flex flex-col justify-between`}>
        <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[#161616]">
          <span className="w-8 h-8 rounded-full grid place-items-center bg-[var(--primary-soft)] text-[var(--primary-text)] border border-[var(--primary-border)]">
            <Scan size={16} />
          </span>
          Zones actives
        </div>
        <div className="flex items-baseline gap-2 mt-3 kpi-num">
          <span className="text-[32px] font-bold tracking-[-1px] text-[#161616]">08</span>
          <span className="text-[13px] font-medium text-[#4b5a52]">Zones</span>
          <Pill tone="green" className="ml-auto">
            +2 hier
          </Pill>
        </div>
      </div>
    </div>
  )
}

export function NutrientsCard() {
  return (
    <div className={`${CARD} p-5 min-h-[84px] flex flex-wrap sm:flex-nowrap items-center gap-4`}>
      <div>
        <h4 className="m-0 text-sm font-semibold text-[#161616]">Statut nutriments du sol</h4>
        <p className="mt-0.5 text-[13px] text-[#4b5a52]">Composition nutritionnelle équilibrée</p>
      </div>
      <div className="sm:ml-auto w-full sm:w-36 h-3.5 rounded-full bg-gradient-to-r from-[#ecfccb] via-[#c6f26b] to-[#65a30d]" />
      <Pill tone="green">Optimal</Pill>
    </div>
  )
}

export function IrrigationControls({
  irrig,
  onToggleIrrig,
  auto,
  onToggleAuto,
}: {
  irrig: boolean
  onToggleIrrig: (v: boolean) => void
  auto: boolean
  onToggleAuto: (v: boolean) => void
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className={`${CARD} p-5 min-h-[156px] flex flex-col`}>
        <Droplet size={20} className="text-[var(--primary-text)]" />
        <h4 className="mt-3 mb-0 text-sm font-semibold text-[#161616]">Arrosage auto</h4>
        <p className="mt-0.5 text-[13px] text-[#4b5a52]">Arrosage toutes les 3 heures</p>
        <Toggle on={irrig} onChange={onToggleIrrig} label="Actif" />
      </div>

      <div className={`${CARD} p-5 min-h-[156px] flex flex-col`}>
        <div className="flex justify-between items-center">
          <FlaskConical size={20} className="text-[var(--primary-text)]" />
          <span className="text-[28px] font-bold tracking-[-1px] leading-none text-[#161616] kpi-num">6.4</span>
        </div>
        <h4 className="mt-2 mb-0 text-sm font-semibold text-[#161616]">Équilibreur de pH</h4>
        <p className="mt-0.5 text-[13px] text-[#4b5a52]">Statut : Stable</p>
        <Toggle on={auto} onChange={onToggleAuto} label="Auto" />
      </div>
    </div>
  )
}

export function FertilizerCard() {
  return (
    <div className={`${CARD} p-5 min-h-[118px]`}>
      <div className="flex justify-between items-start gap-2">
        <div>
          <h4 className="m-0 text-sm font-semibold text-[#161616]">Niveau d&apos;apport en fertilisant</h4>
          <p className="mt-0.5 text-[13px] text-[#4b5a52]">Intensité du dosage en cours</p>
        </div>
        <span className="text-[13px] font-semibold whitespace-nowrap text-[var(--primary-text)]">Modéré - Élevé</span>
      </div>
      <div className="flex gap-1 mt-3.5">
        {FERT_COLORS.map((c, i) => (
          <i key={i} className="flex-1 min-w-[3px] h-5 rounded-[3px]" style={{ background: c }} />
        ))}
      </div>
    </div>
  )
}
