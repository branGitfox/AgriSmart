import React, { useContext, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Bell, Menu } from 'lucide-react'
import { dynamicWeatherIcon, dynamicWeatherText } from '../../helpers/meteo.helper'
import MeteoContext from '../../contexts/MeteoContext'
import { useAuth, getUserInitials } from '../../contexts/auth'

interface NotifItem {
  id: number
  t: string
  s: string
  read: boolean
}

const CHIP =
  'glass-chip flex items-center gap-2 h-10 px-3.5 rounded-full text-[13px] font-medium whitespace-nowrap text-[#161616]'

export default function Header({
  onMenu,
  notifs,
  setNotifs,
}: {
  onMenu: () => void
  notifs: NotifItem[]
  setNotifs: React.Dispatch<React.SetStateAction<NotifItem[]>>
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const meteo = useContext(MeteoContext)
  const { user } = useAuth()
  const weatherText = dynamicWeatherText(
    meteo.temperature_2m,
    meteo.wind_speed_10m,
    meteo.relative_humidity_2m
  )
  const formattedDate = new Date(meteo.time).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const unread = notifs.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-30 pt-3 px-4 md:px-6">
      <div className="glass-panel rounded-2xl h-16 flex items-center gap-2.5 md:gap-3.5 px-4 md:px-5">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Ouvrir le menu"
          className="lg:hidden grid place-items-center w-10 h-10 rounded-xl bg-white/70 border border-white/80 hover:bg-white transition-colors cursor-pointer"
        >
          <Menu size={20} />
        </button>

        <div className="mr-auto text-[15px] md:text-[17px] font-semibold text-[#161616] leading-tight truncate">
          Bonjour, {user?.username ?? 'Bienvenue sur AgriSmart'}
        </div>

        <div className={`${CHIP} !hidden md:!flex`}>
          <img
            src={dynamicWeatherIcon(meteo.temperature_2m, meteo.wind_speed_10m, meteo.relative_humidity_2m)}
            alt=""
            aria-hidden
            className="h-4 w-4 object-contain"
          />
          {Math.round(meteo.temperature_2m)}°C {weatherText}
        </div>
        <div className={`${CHIP} !hidden xl:!flex`}>
          <Calendar size={16} className="text-[var(--primary-text)]" /> Aujourd&apos;hui, {formattedDate}
        </div>

        <div className="relative" ref={ref}>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Notifications"
            className="relative grid place-items-center w-10 h-10 rounded-full glass-chip hover:bg-white/85 transition-colors cursor-pointer"
          >
            <Bell size={18} className="text-[#161616]" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white animate-pulse" />
            )}
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="glass-modal absolute right-0 top-[52px] w-80 max-w-[calc(100vw-32px)] rounded-2xl p-2 z-[60]"
              >
                <div className="flex justify-between items-center m-2.5 text-sm font-semibold text-[#161616]">
                  <span>Notifications</span>
                  <button
                    type="button"
                    className="text-xs font-semibold text-[var(--primary-text)] hover:underline cursor-pointer"
                    onClick={() => setNotifs(notifs.map((n) => ({ ...n, read: true })))}
                  >
                    Tout marquer comme lu
                  </button>
                </div>
                {notifs.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setNotifs(notifs.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                    className="flex items-start gap-2.5 w-full p-2.5 rounded-xl text-left text-[13px] hover:bg-[var(--primary-soft)] transition-colors cursor-pointer"
                  >
                    <span className={`w-2 h-2 rounded-full mt-[5px] shrink-0 ${n.read ? 'bg-black/20' : 'bg-red-500'}`} />
                    <span>
                      <b className="font-semibold text-[#161616]">{n.t}</b>
                      <small className="block mt-0.5 text-[#4b5563]">{n.s}</small>
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {user && (
          <span
            title={user.username}
            className="w-[38px] h-[38px] rounded-full shrink-0 grid place-items-center text-[12px] font-bold text-white bg-[var(--primary)] border border-white/80 shadow-[0_4px_14px_var(--primary-glow)]"
          >
            {getUserInitials(user.username)}
          </span>
        )}
      </div>
    </header>
  )
}
