import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import axios from 'axios'
import Header from '../components/ui/Header'
import Sidebar from '../components/ui/Sidebar'
import MeteoContext from '../contexts/MeteoContext'
import { useAuth } from '../contexts/auth'
import { useNavigate } from 'react-router'

function resolveActiveNav(pathname: string): string {
  if (pathname.includes('/exploitation')) return 'farm'
  if (pathname.includes('/parcelles')) return 'plots'
  if (pathname.includes('/donnees')) return 'data'
  if (pathname.includes('/recommandations')) return 'reco'
  if (pathname.includes('/alertes')) return 'alerts'
  if (pathname.includes('/historique')) return 'history'
  if (pathname.includes('/parametres')) return 'settings'
  return 'overview'
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [active, setActive] = useState(() => resolveActiveNav(pathname))
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [meteoData, setMeteoData] = useState<MeteoResponse>({
    current: {
      time: new Date().toISOString(),
      interval: 900,
      temperature_2m: 13.8,
      wind_speed_10m: 3.4,
      relative_humidity_2m: 12,
    },
  })
  const [notifs, setNotifs] = useState([
    { id: 1, t: 'Humidité critique — Parcelle A', s: 'Manioc : 24 % (seuil 30 %)', read: false },
    { id: 2, t: 'Averse imminente — Parcelle C', s: 'Précipitations estimées à 65 %', read: false },
    { id: 3, t: 'Synchronisation terminée', s: '8 capteurs LoRaWAN connectés', read: true },
  ])

  useEffect(() => {
    setActive(resolveActiveNav(pathname))
    window.scrollTo({ top: 0 })
  }, [pathname])

  useEffect(() => {
    const getMeteoData = async () => {
      try {
        const { data } = await axios.get<MeteoResponse>(
          'https://api.open-meteo.com/v1/forecast?latitude=-1.868&longitude=11.055&current=temperature_2m,wind_speed_10m,relative_humidity_2m'
        )
        setMeteoData(data)
      } catch (error) {
        console.error('Erreur lors de la récupération des données météo', error)
      }
    }

    void getMeteoData()
  }, [])

  return (
    <MeteoContext.Provider value={meteoData.current}>
      <div
        className="relative flex min-h-screen text-[#161616] antialiased overflow-x-hidden"
        style={{
          background: 'linear-gradient(135deg, #f6f7f2 0%, #edf2e8 45%, #f8f8f4 100%)',
        }}
      >
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden>
          <div
            className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full blur-[110px] opacity-55"
            style={{ background: 'radial-gradient(circle, rgba(31,77,54,0.14) 0%, rgba(31,77,54,0) 70%)' }}
          />
          <div
            className="absolute top-[34%] right-[-100px] w-[520px] h-[520px] rounded-full blur-[120px] opacity-50"
            style={{ background: 'radial-gradient(circle, rgba(31,77,54,0.12) 0%, rgba(31,77,54,0) 72%)' }}
          />
          <div
            className="absolute -bottom-36 left-[28%] w-[480px] h-[480px] rounded-full blur-[120px] opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(198,242,107,0.2) 0%, rgba(31,77,54,0.08) 50%, transparent 75%)' }}
          />
        </div>

        <Sidebar
          active={active}
          onNav={setActive}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          user={user}
          onLogout={() => {
            logout()
            navigate('/login', { replace: true })
          }}
        />

        <div
          className={`relative z-10 flex-1 min-w-0 transition-all duration-300 ease-out ${
            collapsed ? 'lg:ml-[96px]' : 'lg:ml-[296px]'
          }`}
        >
          <Header onMenu={() => setMenuOpen(true)} notifs={notifs} setNotifs={setNotifs} />
          {children}
        </div>
      </div>
    </MeteoContext.Provider>
  )
}

export default AdminLayout
