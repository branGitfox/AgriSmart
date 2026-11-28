import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Cloud, Droplet, Leaf } from 'lucide-react'
import { CARD } from './agriShared'
import { Pill } from './UiPrimitives'

export default function Recommendations({ onAll }: { onAll: () => void }) {
  const [planned, setPlanned] = useState(false)
  const [noted, setNoted] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className={`${CARD} p-6`}
    >
      <div className="flex flex-wrap justify-between items-start gap-4 mb-5">
        <div>
          <h3 className="m-0 text-[22px] font-semibold tracking-[-0.3px] text-[#132a1e]">
            Recommandations agronomiques prioritaires
          </h3>
          <p className="mt-1 text-[13px] text-[#4b5a52]">
            Consignes calculées en fonction du bilan hydrique prévisionnel et des espèces cultivées
          </p>
        </div>
        <button
          type="button"
          onClick={onAll}
          className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#064e2b] hover:gap-3 transition-all cursor-pointer"
        >
          Voir les 6 recommandations <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <article className="rounded-2xl p-6 min-h-[224px] flex flex-col bg-[#fdf3f1] border border-[#dc2626]/10">
          <div className="flex justify-between items-center mb-3 text-[11px] font-semibold">
            <Pill tone="red">
              <AlertTriangle size={11} /> Priorité Haute
            </Pill>
            <span className="text-[#4b5a52]">Parcelle A (Manioc)</span>
          </div>
          <h4 className="m-0 mb-2 text-xl font-semibold text-[#1c2b24]">Irrigation d&apos;urgence requise</h4>
          <p className="m-0 text-sm leading-relaxed text-[#3d4b44]">
            L&apos;humidité du sol a chuté à <b>24%</b>, franchissant le seuil critique de flétrissement (30%) sur sol
            ferrallitique. Un stress prolongé compromettra la phase de tubérisation racinaire.
          </p>
          <div className="mt-auto pt-5 flex flex-wrap justify-between items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-[#1c2b24]">
              <Droplet size={14} className="text-[#dc2626]" /> Volume conseillé : 4 200 L
            </span>
            <button
              type="button"
              onClick={() => setPlanned(!planned)}
              className={`px-4 py-2 rounded-xl text-[13px] font-semibold text-white transition-all cursor-pointer active:scale-95 ${
                planned ? 'bg-[#14532d]' : 'bg-[#064e2b] hover:bg-[#0b6639]'
              }`}
            >
              {planned ? 'Irrigation planifiée ✓' : 'Planifier irrigation'}
            </button>
          </div>
        </article>

        <article className="rounded-2xl p-6 min-h-[224px] flex flex-col bg-[#e9f1ea] border border-[#064e2b]/10">
          <div className="flex justify-between items-center mb-3 text-[11px] font-semibold">
            <Pill tone="blue">
              <Cloud size={11} /> Événement Météorologique
            </Pill>
            <span className="text-[#4b5a52]">Parcelle C (Banane)</span>
          </div>
          <h4 className="m-0 mb-2 text-xl font-semibold text-[#1c2b24]">Averse imminente : Reporter l&apos;arrosage</h4>
          <p className="m-0 text-sm leading-relaxed text-[#3d4b44]">
            Précipitations tropicales estimées à 65% entre 16h30 et 19h00. Éviter toute saturation sur le sol argileux
            pour prévenir l&apos;asphyxie racinaire et les risques de pourriture des rejets.
          </p>
          <div className="mt-auto pt-5 flex flex-wrap justify-between items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-[#1c2b24]">
              <Leaf size={14} className="text-[#15803d]" /> Économie d&apos;eau : 6 800 L
            </span>
            <button
              type="button"
              onClick={() => setNoted(!noted)}
              className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer active:scale-95 ${
                noted ? 'bg-[#064e2b] text-white' : 'bg-[#dce6df] hover:bg-[#cfdcd3] text-[#1c2b24]'
              }`}
            >
              {noted ? 'Noté ✓' : 'Prendre note'}
            </button>
          </div>
        </article>
      </div>
    </motion.section>
  )
}
