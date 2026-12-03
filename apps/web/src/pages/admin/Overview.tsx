import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { INITIAL_PARCELS, type ParcelItem, type PeriodKey } from '../../components/ui/agriShared'
import axios from 'axios'
import {
  FertilizerCard,
  HealthAndZones,
  IrrigationControls,
  KpiGrid,
  NutrientsCard,
  OverviewTopBar,
  WeatherCard,
} from '../../components/ui/OverviewWidgets'
import WaterChart from '../../components/ui/WaterChart'
import MapCard from '../../components/ui/MapCard'
import Assistant from '../../components/ui/Assistant'
import ParcelTable from '../../components/ui/ParcelTable'
import Recommendations from '../../components/ui/Recommendations'

export default function Overview({ onAllReco }: { onAllReco?: () => void }) {
  const [period, setPeriod] = useState<PeriodKey>('7 jours')
  const [loading, setLoading] = useState(false)
  const [sync, setSync] = useState('il y a 8 min')
  const [parcels, setParcels] = useState<ParcelItem[]>(INITIAL_PARCELS)
  const [irrig, setIrrig] = useState(true)
  const [auto, setAuto] = useState(true)
  const [valve, setValve] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200)
  }

  const refresh = () => {
    if (loading) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSync("à l'instant")
      showToast('Mesures télémétriques actualisées avec succès.')
    }, 800)
  }

  const handleAddParcel = (parcel: ParcelItem) => {
    setParcels((prev) => [...prev, parcel])
    showToast(`Parcelle ${parcel.id} (${parcel.name}) ajoutée à la carte et au suivi.`)
  }

  const handleDeleteParcel = (id: string) => {
    setParcels((prev) => prev.filter((p) => p.id !== id))
    showToast(`Parcelle ${id} supprimée de la carte.`)
  }

  const [meteoData, setMeteoData] = useState<MeteoResponse>({ current: {
    time: "2026-11-30T09:15",
    interval: 900,
    temperature_2m: 13.8,
    wind_speed_10m: 3.4,
    relative_humidity_2m:12
  }
  })

const getMeteoData = async (lat: number, long: number) => {
        try{
            await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,wind_speed_10m,relative_humidity_2m`)
            .then(({data}) => setMeteoData(data))
        }catch(err){
            console.log("Erreur lors de la recuperation des données")
        }
}
  
useEffect(() => {
  getMeteoData(33.5731104, -7.5898434)
}, [])
  return (
    <main className="px-4 md:px-6 pt-5 md:pt-6 pb-10">
      {/* Toast notification fluide */}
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

      {/* En-tête de la vue d'ensemble */}
      <OverviewTopBar
        sync={sync}
        period={period}
        onPeriodChange={setPeriod}
        loading={loading}
        onRefresh={refresh}
      />

      {/* Cartes KPI */}
      <KpiGrid parcels={parcels} />

      {/* Grille principale : Climat/Capteurs/Graphique à gauche + Carte Satellite/IA à droite */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,544fr)_minmax(0,384fr)] gap-4 items-stretch mb-6">
        <div className="flex flex-col gap-4 min-w-0">
          <WeatherCard current={meteoData.current} />
          <HealthAndZones />
          <NutrientsCard />
          <IrrigationControls
            irrig={irrig}
            onToggleIrrig={(v) => {
              setIrrig(v)
              showToast(v ? 'Arrosage automatique activé.' : 'Arrosage automatique mis en pause.')
            }}
            auto={auto}
            onToggleAuto={(v) => {
              setAuto(v)
              showToast(v ? 'Régulation pH en mode Auto.' : 'Régulation pH en mode Manuel.')
            }}
          />
          <FertilizerCard />
          <WaterChart period={period} />
        </div>

        <div className="flex flex-col gap-4 min-w-0">
          <MapCard parcels={parcels} onAddParcel={handleAddParcel} onDeleteParcel={handleDeleteParcel} />
          <Assistant />
        </div>
      </div>

      {/* Tableau télémétrique des parcelles */}
      <ParcelTable
        parcels={parcels}
        valve={valve}
        onToggleValve={() => {
          const next = !valve
          setValve(next)
          showToast(next ? 'Vanne Parcelle A ouverte (irrigation en cours).' : 'Vanne Parcelle A fermée.')
        }}
      />

      {/* Recommandations agronomiques */}
      <Recommendations onAll={onAllReco ?? (() => showToast('Ouverture des recommandations...'))} />
    </main>
  )
}
