import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, MoreHorizontal, ClipboardList } from 'lucide-react'
import aiMascot from '../../assets/agrismart-mascot.png'
import { CARD, type ChatMsg } from './agriShared'

const REPLIES: Record<string, string> = {
  irrig: "J'ai programmé l'irrigation automatique de la Parcelle A : 15 mm à 13h30, avant l'averse prévue.",
  calc: 'Calcul : 3,5 ha × 15 mm = 525 m³ théoriques ; ajusté à 4 200 L/zone selon le débit des vannes et la pluie annoncée.',
  default:
    "Merci pour votre question. D'après les dernières mesures, l'humidité moyenne est de 42 % ; je recommande de prioriser la Parcelle A (Manioc).",
}

export default function Assistant() {
  const [msgs, setMsgs] = useState<ChatMsg[]>([{ id: 0, from: 'ai', diag: true }])
  const [text, setText] = useState('')
  const end = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [msgs])

  const push = (from: 'ai' | 'me', body: string) =>
    setMsgs((m) => [...m, { id: Date.now() + Math.random(), from, body }])

  const send = (q?: string, key?: string) => {
    const t = (q ?? text).trim()
    if (!t) return
    push('me', t)
    setText('')
    setTimeout(() => push('ai', (key && REPLIES[key]) || REPLIES.default), 500)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className={`${CARD} flex-1 p-5 flex flex-col min-h-[480px]`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <img
              src={aiMascot}
              alt="Mascotte AgriSmart AI"
              className="w-20 h-20 object-contain drop-shadow-md"
            />
            <span className="absolute bottom-1 right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white" />
          </div>
          <div>
            <h3 className="m-0 text-lg font-semibold leading-snug text-[#132a1e]">AgriSmart AI Assistant</h3>
            <p className="mt-0.5 text-[11px] font-semibold text-[#15803d]">Conseiller agro-climatique en continu</p>
          </div>
        </div>
        <button type="button" aria-label="Options" className="p-1 rounded-lg hover:bg-[#f2f7f4] cursor-pointer">
          <MoreHorizontal size={18} color="#6b7b72" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col justify-end gap-3 py-4 max-h-[540px]">
        {msgs.map((m) =>
          m.diag ? (
            <div key={m.id} className="rounded-xl bg-[#f2f7f4] px-4 py-3.5 text-[13px] leading-5 text-[#2a3a32] border border-[#064e2b]/[0.06]">
              <div className="flex justify-between items-center mb-1.5 text-[11px] font-semibold text-[#14532d]">
                <span className="flex items-center gap-1.5">
                  <ClipboardList size={13} /> Diagnostic Parcelle A &amp; C
                </span>
                <em className="not-italic text-[#4b5a52]">10:14</em>
              </div>
              &ldquo;La baisse d&apos;humidité à <b>24%</b> sur le Manioc nécessite un apport ciblé de <b>15 mm</b> avant
              14h pour préserver la tubérisation. Inversement, retenez l&apos;irrigation sur la Banane plantain vu les
              65% de pluie annoncés.&rdquo;
              <div className="flex flex-wrap gap-2 mt-2.5">
                <button
                  type="button"
                  className="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-[#064e2b] hover:bg-[#0b6639] text-white transition-colors cursor-pointer"
                  onClick={() => send("Appliquer l'irrigation auto", 'irrig')}
                >
                  Appliquer l&apos;irrigation auto
                </button>
                <button
                  type="button"
                  className="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-[#e2ebe6] hover:bg-[#d5e3db] text-[#14532d] transition-colors cursor-pointer"
                  onClick={() => send('Détails du calcul', 'calc')}
                >
                  Détails du calcul
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-end gap-2 ${m.from === 'me' ? 'self-end max-w-[85%]' : 'max-w-[92%]'}`}
            >
              {m.from === 'ai' && (
                <img
                  src={aiMascot}
                  alt="AI"
                  className="w-9 h-9 object-contain drop-shadow-sm shrink-0"
                />
              )}
              <div
                className={`rounded-xl px-4 py-3 text-[13px] leading-5 ${
                  m.from === 'me' ? 'bg-[#064e2b] text-white shadow-sm' : 'bg-[#f2f7f4] text-[#2a3a32]'
                }`}
              >
                {m.body}
              </div>
            </motion.div>
          ),
        )}
        <div ref={end} />
      </div>

      <div className="flex items-center h-11 mt-2 rounded-xl bg-[#f2f7f4] pl-4 pr-2 border border-transparent focus-within:border-[#064e2b]/25 transition-colors">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Poser une question sur vos cultures..."
          className="flex-1 min-w-0 bg-transparent outline-none text-[13px] text-[#1c2b24] placeholder:text-[#5b6b62]"
        />
        <button
          type="button"
          onClick={() => send()}
          aria-label="Envoyer"
          className="w-8 h-8 rounded-lg grid place-items-center bg-[#064e2b] hover:bg-[#0b6639] text-white transition-colors cursor-pointer"
        >
          <ArrowUp size={16} />
        </button>
      </div>
    </motion.section>
  )
}
