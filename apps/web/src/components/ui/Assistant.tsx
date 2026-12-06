import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, MoreHorizontal, ClipboardList, Mic, MicOff, Volume2 } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import mascot from '../../assets/agrismart-mascot.png'
import { CARD, type ChatMsg } from './agriShared'
import { chatSchema } from '../../helpers/formSchemas'
import type { ChatFormValues } from '../../types/forms'

const REPLIES: Record<string, string> = {
  irrig: "J'ai programmé l'irrigation automatique de la Parcelle A : 15 mm à 13h30, avant l'averse prévue.",
  calc: 'Calcul : 3,5 ha × 15 mm = 525 m³ théoriques ; ajusté à 4 200 L/zone selon le débit des vannes et la pluie annoncée.',
  default:
    "Merci pour votre question. D'après les dernières mesures, l'humidité moyenne est de 42 % ; je recommande de prioriser la Parcelle A (Manioc).",
}

export default function Assistant() {
  const [msgs, setMsgs] = useState<ChatMsg[]>([{ id: 0, from: 'ai', diag: true }])
  const [listening, setListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<ChatFormValues>({
    defaultValues: { message: '' },
    resolver: yupResolver(chatSchema),
  })
  const text = useWatch({ control, name: 'message' })
  const end = useRef<HTMLDivElement | null>(null)
  const recognition = useRef<SpeechRecognition | null>(null)

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [msgs])

  useEffect(() => () => {
    if (recognition.current) {
      recognition.current.onresult = null
      recognition.current.onerror = null
      recognition.current.onend = null
      recognition.current.abort()
    }
    window.speechSynthesis?.cancel()
  }, [])

  const push = (from: 'ai' | 'me', body: string) =>
    setMsgs((m) => [...m, { id: Date.now() + Math.random(), from, body }])

  const toggleVoice = () => {
    setVoiceError('')

    if (listening) {
      recognition.current?.stop()
      return
    }

    const SpeechRecognitionApi = window.SpeechRecognition ?? window.webkitSpeechRecognition
    if (!SpeechRecognitionApi) {
      setVoiceError("La saisie vocale n'est pas prise en charge par ce navigateur.")
      return
    }

    const speech = new SpeechRecognitionApi()
    speech.lang = 'fr-FR'
    speech.continuous = false
    speech.interimResults = false
    speech.onresult = (event) => {
      const transcript = Array.from(event.results)
        .slice(event.resultIndex)
        .map((result) => result[0]?.transcript ?? '')
        .join(' ')
        .trim()

      if (transcript) {
        setValue('message', `${text}${text.trim() ? ' ' : ''}${transcript}`, { shouldDirty: true })
      }
    }
    speech.onerror = (event) => {
      setVoiceError(
        event.error === 'not-allowed'
          ? "L'accès au microphone a été refusé. Autorisez-le dans les paramètres du navigateur."
          : 'La reconnaissance vocale a échoué. Réessayez.'
      )
      setListening(false)
    }
    speech.onend = () => setListening(false)
    recognition.current = speech

    try {
      speech.start()
      setListening(true)
    } catch {
      setVoiceError("Impossible de démarrer le microphone. Vérifiez les autorisations du navigateur.")
    }
  }

  const speakSummary = (summary: string) => {
    if (!('speechSynthesis' in window)) {
      setVoiceError('La synthèse vocale n’est pas prise en charge par ce navigateur.')
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(summary)
    utterance.lang = 'fr-FR'
    utterance.onerror = () => {
      setVoiceError('La lecture vocale a échoué. Réessayez.')
    }
    window.speechSynthesis.speak(utterance)
  }

  const requestSummary = () => {
    setVoiceError('')
    const recentReplies = msgs
      .filter((msg) => msg.from === 'ai' && msg.body)
      .slice(-2)
      .map((msg) => msg.body)
    const summary = recentReplies.length
      ? `Résumé des derniers conseils : ${recentReplies.join(' ')}`
      : "Résumé du diagnostic : la parcelle A présente une humidité faible à 24 %. Un apport ciblé de 15 millimètres est conseillé. Pour la parcelle C, la pluie annoncée invite à reporter l’irrigation."

    push('me', 'Résume la conversation à voix haute')
    setTimeout(() => {
      push('ai', summary)
      speakSummary(summary)
    }, 500)
  }

  const send = (q?: string, key?: string) => {
    const t = (q ?? text).trim()
    if (!t) return
    push('me', t)
    setValue('message', '')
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
            <img src={mascot} alt="Mascotte robot AgriSmart" className="h-12 w-12 object-contain drop-shadow-sm" />
            <span className="absolute bottom-1 right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white" />
          </div>
          <div>
            <h3 className="m-0 text-lg font-semibold leading-snug text-[#161616]">Conseiller AgriSmart</h3>
            <p className="mt-0.5 text-[11px] font-semibold text-[var(--primary-text)]">Conseils agro-climatiques</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={requestSummary}
            aria-label="Demander un résumé vocal"
            title="Demander un résumé vocal"
            className="p-1.5 rounded-full text-[var(--primary-dark)] hover:bg-[var(--primary-soft)] cursor-pointer"
          >
            <Volume2 size={18} />
          </button>
          <button type="button" aria-label="Options" className="p-1.5 rounded-full hover:bg-white/70 cursor-pointer">
            <MoreHorizontal size={18} color="#6b7b72" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col justify-end gap-3 py-4 max-h-[540px]">
        {msgs.map((m) =>
          m.diag ? (
            <div key={m.id} className="rounded-2xl bg-white/55 backdrop-blur-md px-4 py-3.5 text-[13px] leading-5 text-[#2a3a32] border border-white/75">
              <div className="flex justify-between items-center mb-1.5 text-[11px] font-semibold text-[var(--primary-text)]">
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
                  className="btn-primary-glass text-[11px] font-semibold px-3 py-1.5 rounded-full cursor-pointer"
                  onClick={() => send("Appliquer l'irrigation auto", 'irrig')}
                >
                  Appliquer l&apos;irrigation auto
                </button>
                <button
                  type="button"
                  className="btn-secondary-glass text-[11px] font-semibold px-3 py-1.5 rounded-full cursor-pointer"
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
                <img src={mascot} alt="" aria-hidden className="h-8 w-8 shrink-0 object-contain" />
              )}
              <div
                className={`rounded-2xl px-4 py-3 text-[13px] leading-5 ${
                  m.from === 'me'
                    ? 'bg-[var(--primary)] text-white font-medium shadow-[0_4px_14px_var(--primary-glow)]'
                    : 'bg-white/60 backdrop-blur-md border border-white/75 text-[#2a3a32]'
                }`}
              >
                {m.body}
              </div>
            </motion.div>
          ),
        )}
        <div ref={end} />
      </div>

      {listening && (
        <p role="status" className="mt-2 text-center text-xs font-medium text-[var(--primary-text)]">
          Je vous écoute…
        </p>
      )}
      {voiceError && (
        <p role="alert" className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {voiceError}
        </p>
      )}

      <form
        onSubmit={handleSubmit(({ message }) => send(message))}
        noValidate
        className="glass-input flex items-center h-11 mt-2 rounded-full pl-4 pr-1.5"
      >
        <input
          {...register('message')}
          placeholder="Poser une question sur vos cultures..."
          aria-invalid={!!errors.message}
          className="flex-1 min-w-0 bg-transparent outline-none text-[13px] text-[#161616] placeholder:text-[#5b6b62]"
        />
        <button
          type="button"
          onClick={toggleVoice}
          aria-label={listening ? "Arrêter l'écoute" : 'Saisir par la voix'}
          title={listening ? "Arrêter l'écoute" : 'Saisir par la voix'}
          className={`mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
            listening ? 'bg-red-100 text-red-700' : 'text-[var(--primary-dark)] hover:bg-[var(--primary-soft)]'
          }`}
        >
          {listening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>
        <button
          type="submit"
          aria-label="Envoyer"
          className="btn-primary-glass w-8 h-8 rounded-full grid place-items-center cursor-pointer"
        >
          <ArrowUp size={16} />
        </button>
      </form>
      {errors.message && <p role="alert" className="mt-1 text-center text-[11px] text-red-600">{errors.message.message}</p>}
    </motion.section>
  )
}
