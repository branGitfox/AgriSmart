
import { useState } from 'react'
import Header from '../components/ui/Header'
import Sidebar from '../components/ui/Sidebar'

function AdminLayout({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [notifs, setNotifs] = useState([
    { id: 1, t: 'Humidité critique — Parcelle A', s: 'Manioc : 24 % (seuil 30 %)', read: false },
    { id: 2, t: 'Averse imminente — Parcelle C', s: 'Précipitations estimées à 65 %', read: false },
    { id: 3, t: 'Synchronisation terminée', s: '8 capteurs LoRaWAN connectés', read: true },
  ])

  return (
    <div className="flex min-h-screen bg-[#f0faf2] text-[#1c2b24] antialiased font-sans">
      <Sidebar
        active={active}
        onNav={setActive}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        onLogout={() => null}
      />

      <div className={`flex-1 min-w-0 transition-all duration-300 ease-out ${collapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header onMenu={() => setMenuOpen(true)} notifs={notifs} setNotifs={setNotifs} />
        {children}
      </div>
    </div>
  )
}

export default AdminLayout