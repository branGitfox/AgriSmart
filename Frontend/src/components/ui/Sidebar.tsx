import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router'
import {
  LayoutGrid,
  Tractor,
  Sprout,
  Radio,
  Droplet,
  BellRing,
  History,
  Settings,
  LogOut,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

const NAV = [
  { id: 'overview', label: "Vue d'ensemble", icon: LayoutGrid, to: '/admin/' },
  { id: 'farm', label: 'Mon exploitation', icon: Tractor, to: '/exploitation' },
  { id: 'plots', label: 'Mes parcelles', icon: Sprout, to: '/parcelles' },
  { id: 'data', label: 'Données & mesures', icon: Radio, to: '/donnees' },
  { id: 'reco', label: 'Recommandations', icon: Droplet, to: '/recommandations' },
  { id: 'alerts', label: 'Alertes', icon: BellRing, to: '/alertes', badge: 2 },
  { id: 'history', label: 'Historique', icon: History, to: '/historique' },
]

export default function Sidebar({
  active,
  onNav,
  open,
  onClose,
  collapsed,
  onToggleCollapse,
  onLogout,
}: {
  active: string
  onNav: (id: string) => void
  open: boolean
  onClose: () => void
  collapsed: boolean
  onToggleCollapse: () => void
  onLogout: () => void
}) {
  const itemClass = (on: boolean) =>
    `relative flex items-center ${
      collapsed ? 'justify-center px-0 w-11 mx-auto' : 'gap-3 px-3.5 w-full'
    } h-10 rounded-xl text-sm text-left transition-colors duration-150 cursor-pointer ${
      on ? 'text-white font-semibold' : 'font-medium text-[#374740] hover:bg-[#e8f7ec] hover:text-[#064e2b]'
    }`

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 bg-white border-r border-[#064e2b]/[0.07] z-50 flex flex-col transition-all duration-300 ease-out ${
          collapsed ? 'lg:w-20' : 'lg:w-72'
        } w-72 ${open ? 'translate-x-0 shadow-2xl' : '-translate-x-full'} lg:translate-x-0 lg:shadow-none`}
      >
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Déplier la barre latérale' : 'Réduire la barre latérale'}
          title={collapsed ? 'Déplier le menu' : 'Réduire en icônes'}
          className="hidden lg:grid place-items-center absolute -right-3.5 top-7 w-7 h-7 rounded-full bg-white border border-[#064e2b]/15 text-[#064e2b] shadow-md hover:bg-[#064e2b] hover:text-white transition-colors z-50 cursor-pointer"
        >
          {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
        </button>

        <div className={`h-20 flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-6'}`}>
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#15803d] to-[#064e2b] text-white grid place-items-center shrink-0 shadow-sm">
              <Sprout size={19} />
            </span>
            {!collapsed && (
              <span className="text-[23px] font-extrabold italic tracking-[-0.8px] text-[#15803d] whitespace-nowrap">
                Agri<span className="text-[#064e2b]">Smart</span>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="lg:hidden p-1.5 rounded-lg text-[#4b5a52] hover:bg-[#f2f7f4]"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="px-3 pt-2 flex flex-col gap-1.5 flex-1 overflow-y-auto">
          {NAV.map(({ id, label, icon: Icon, to, badge }) => {
            const isActive = active === id
            return (
              <Link
                key={id}
                to={to}
                title={collapsed ? label : undefined}
                className={itemClass(isActive)}
                onClick={() => {
                  onNav(id)
                  onClose()
                }}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#064e2b] to-[#0b6639] shadow-[0_4px_12px_rgba(6,78,43,0.22)] -z-10" />
                )}
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
                {badge ? (
                  collapsed ? (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                  ) : (
                    <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full grid place-items-center text-[11px] font-bold bg-[#fee2e2] text-[#dc2626]">
                      {badge}
                    </span>
                  )
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto bg-[#f8faf8] border-t border-[#064e2b]/6 px-3 pt-3 pb-4 flex flex-col gap-1.5">
          <Link
            to="/parametres"
            title={collapsed ? 'Paramètres' : undefined}
            className={itemClass(active === 'settings')}
            onClick={() => {
              onNav('settings')
              onClose()
            }}
          >
            {active === 'settings' && (
              <span className="absolute inset-0 rounded-xl bg-linear-to-r from-[#064e2b] to-[#0b6639] -z-10" />
            )}
            <Settings size={18} className="shrink-0" />
            {!collapsed && <span>Paramètres</span>}
          </Link>

          <div
            title={collapsed ? 'Ravomanana B.F — Exploitation Agropastorale de Mouila' : undefined}
            className={`flex items-center ${
              collapsed ? 'justify-center p-1.5' : 'gap-2.5 py-2 pl-2 pr-3'
            } bg-white rounded-xl border border-[#064e2b]/6 my-1 min-w-0`}
          >
            <span className="w-8 h-8 rounded-full shrink-0 grid place-items-center text-[11px] font-bold text-white bg-linear-to-br from-[#7c5a3a] to-[#3b2a1d]">
              RB
            </span>
            {!collapsed && (
              <div className="min-w-0 leading-tight">
                <b className="block text-xs font-semibold truncate">Ravomanana B.F</b>
                <small className="block text-[11px] font-medium text-[#4b5a52] truncate">
                  Exploitation de Mouila
                </small>
              </div>
            )}
          </div>

          <button
            type="button"
            title={collapsed ? 'Déconnexion' : undefined}
            className={itemClass(false)}
            onClick={onLogout}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>
    </>
  )
}