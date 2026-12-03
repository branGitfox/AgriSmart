import { motion, useReducedMotion } from 'framer-motion'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, LayoutGrid } from 'lucide-react'

const ROWS = [346, 363, 380]
const COLUMNS = Array.from({ length: 13 }, (_, i) => 20 + i * 37)

function Illustration() {
  const reduce = useReducedMotion()

  return (
    <svg
      viewBox="0 0 480 400"
      role="img"
      aria-label="Un épouvantail dans un champ, à côté d'un panneau qui indique un point d'interrogation"
      className="w-full h-auto"
    >
      <circle cx="240" cy="200" r="184" fill="#e8f7ec" />

      <circle cx="378" cy="96" r="34" fill="#fbbf24" />
      <circle cx="378" cy="96" r="46" fill="#fbbf24" opacity="0.18" />

      <g fill="#ffffff">
        <rect x="70" y="92" width="86" height="22" rx="11" />
        <rect x="92" y="76" width="50" height="26" rx="13" />
        <rect x="290" y="150" width="72" height="18" rx="9" />
        <rect x="308" y="137" width="38" height="20" rx="10" />
      </g>

      <path d="M0 292 Q110 246 230 284 T480 276 V400 H0 Z" fill="#bbf7d0" />
      <path d="M0 330 Q140 304 260 326 T480 318 V400 H0 Z" fill="#15803d" />
      <path d="M0 330 Q140 304 260 326 T480 318" fill="none" stroke="#064e2b" strokeWidth="2" opacity="0.35" />

      {ROWS.map((y, r) => (
        <g key={y}>
          <path
            d={`M0 ${y + 3} H480`}
            stroke="#064e2b"
            strokeWidth="1.5"
            opacity="0.22"
          />
          {COLUMNS.map((x) => (
            <g key={x} transform={`translate(${x + (r % 2) * 18} ${y})`}>
              <path d="M0 0 V-9" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" />
              <ellipse cx="-4" cy="-10" rx="4.2" ry="2.2" transform="rotate(-30 -4 -10)" fill="#86efac" />
              <ellipse cx="4" cy="-10" rx="4.2" ry="2.2" transform="rotate(30 4 -10)" fill="#86efac" />
            </g>
          ))}
        </g>
      ))}

      <g>
        <rect x="237" y="206" width="6" height="128" rx="3" fill="#7c5a3a" />
        <line x1="194" y1="224" x2="286" y2="224" stroke="#7c5a3a" strokeWidth="6" strokeLinecap="round" />
        <path d="M214 222 H266 L260 282 H220 Z" fill="#0b6639" />
        <path d="M214 222 H266 L264 236 H216 Z" fill="#064e2b" opacity="0.4" />
        <g stroke="#d9a441" strokeWidth="2" strokeLinecap="round">
          <path d="M194 224 l-8 -6 M194 224 l-9 1 M194 224 l-8 7" />
          <path d="M286 224 l8 -6 M286 224 l9 1 M286 224 l8 7" />
        </g>
        <circle cx="240" cy="198" r="15" fill="#f3d9b1" />
        <circle cx="235" cy="196" r="1.8" fill="#3b2a1d" />
        <circle cx="245" cy="196" r="1.8" fill="#3b2a1d" />
        <path d="M235 204 Q240 207 245 204" fill="none" stroke="#3b2a1d" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="240" cy="188" rx="29" ry="5.5" fill="#c58f2e" />
        <path d="M225 188 Q240 158 255 188 Z" fill="#d9a441" />
        <rect x="225" y="180" width="30" height="5" fill="#064e2b" />
      </g>

      <g>
        <rect x="357" y="226" width="6" height="108" rx="3" fill="#7c5a3a" />
        <line x1="326" y1="226" x2="394" y2="226" stroke="#7c5a3a" strokeWidth="5" strokeLinecap="round" />
        <motion.g
          style={{ originX: 0.5, originY: 0 }}
          animate={reduce ? undefined : { rotate: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <line x1="338" y1="226" x2="338" y2="244" stroke="#7c5a3a" strokeWidth="2" />
          <line x1="382" y1="226" x2="382" y2="244" stroke="#7c5a3a" strokeWidth="2" />
          <rect x="320" y="244" width="80" height="38" rx="5" fill="#ffffff" stroke="#7c5a3a" strokeWidth="3" />
          <text
            x="360"
            y="271"
            textAnchor="middle"
            fontSize="24"
            fontWeight="800"
            fill="#064e2b"
            fontFamily="inherit"
          >
            ?
          </text>
        </motion.g>
      </g>
    </svg>
  )
}

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-[#f8faf8] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 items-center gap-10 lg:gap-16">
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <p className="text-8xl sm:text-9xl font-extrabold italic tracking-[-4px] leading-none text-[#15803d]">
            404
          </p>
          <h1 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#064e2b]">
            Cette parcelle est introuvable
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4b5a52] max-w-md mx-auto lg:mx-0">
            La page que vous cherchez a été déplacée, supprimée ou n'a jamais existé.
            Vérifiez l'adresse ou revenez à votre tableau de bord.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#064e2b] to-[#0b6639] shadow-[0_4px_12px_rgba(6,78,43,0.22)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d]"
            >
              <LayoutGrid size={18} />
              Retour au tableau de bord
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold text-[#064e2b] bg-white border border-[#064e2b]/15 transition-colors hover:bg-[#e8f7ec] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d]"
            >
              <ArrowLeft size={18} />
              Page précédente
            </button>
          </div>
        </div>

        <motion.div
          className="order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Illustration />
        </motion.div>
      </div>
    </main>
  )
}