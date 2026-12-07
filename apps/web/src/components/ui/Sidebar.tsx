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
import type { AuthenticatedUser } from '../../contexts/auth'
import { getUserInitials } from '../../contexts/auth'

const NAV_GROUPS = [
  {
    title: 'Pilotage',
    items: [
      { id: 'overview', label: "Vue d'ensemble", icon: LayoutGrid, to: '/admin/' },
      { id: 'farm', label: 'Mon exploitation', icon: Tractor, to: '/admin/exploitation' },
      { id: 'plots', label: 'Mes parcelles', icon: Sprout, to: '/admin/parcelles' },
    ],
  },
  {
    title: 'Analyse & Suivi',
    items: [
      { id: 'data', label: 'Données & mesures', icon: Radio, to: '/admin/donnees' },
      { id: 'reco', label: 'Recommandations', icon: Droplet, to: '/admin/recommandations' },
      { id: 'alerts', label: 'Alertes', icon: BellRing, to: '/admin/alertes', badge: 2 },
      { id: 'history', label: 'Historique', icon: History, to: '/admin/historique' },
    ],
  },
]

export default function Sidebar({
  active,
  onNav,
  open,
  onClose,
  collapsed,
  onToggleCollapse,
  user,
  onLogout,
}: {
  active: string
  onNav: (id: string) => void
  open: boolean
  onClose: () => void
  collapsed: boolean
  onToggleCollapse: () => void
  user: AuthenticatedUser | null
  onLogout: () => void
}) {
  const username = user?.username ?? 'Utilisateur'
  const initials = user ? getUserInitials(user.username) : '??'

  const itemClass = (on: boolean) =>
    `relative flex items-center ${
      collapsed ? 'justify-center px-0 w-11 mx-auto' : 'gap-3 px-3.5 w-full'
    } h-10 rounded-xl text-[13.5px] text-left transition-all duration-200 ease-out cursor-pointer ${
      on
        ? 'text-white font-semibold bg-[var(--primary-soft-strong)] border border-[var(--primary-border)] shadow-[0_6px_18px_var(--primary-glow)]'
        : 'font-medium text-[#374151] hover:bg-white/60 hover:text-[#161616] border border-transparent'
    }`

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`glass-panel fixed inset-y-0 left-0 lg:top-4 lg:bottom-4 lg:left-4 lg:rounded-3xl z-50 flex flex-col transition-all duration-300 ease-out ${
          collapsed ? 'lg:w-[76px]' : 'lg:w-[272px]'
        } w-[272px] ${open ? 'translate-x-0 shadow-2xl' : '-translate-x-full'} lg:translate-x-0`}
      >
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Déplier la barre latérale' : 'Réduire la barre latérale'}
          title={collapsed ? 'Déplier le menu' : 'Réduire en icônes'}
          className="hidden lg:grid place-items-center absolute -right-3.5 top-7 w-7 h-7 rounded-full glass-panel text-[#161616] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary-border)] transition-all duration-200 z-50 cursor-pointer"
        >
          {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
        </button>

        <div className={`h-20 flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-5'}`}>
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            {collapsed ? (
              <span className="w-10 h-10 rounded-xl bg-[var(--primary)] text-white grid place-items-center shadow-[0_4px_14px_var(--primary-glow)]">
                <Sprout size={20} strokeWidth={2.2} />
              </span>
            ) : (
              <img src="/logo-agrismart.png" alt="Logo AgriSmart" className="h-11 w-auto object-contain" />
            )}
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="lg:hidden p-1.5 rounded-xl text-[#374151] hover:bg-white/70 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="px-3 pt-1 flex flex-col gap-4 flex-1 overflow-y-auto">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              {!collapsed && (
                <span className="px-3.5 pb-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b7280]">
                  {group.title}
                </span>
              )}
              {group.items.map(({ id, label, icon: Icon, to, badge }) => {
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
                    <Icon
                      size={18}
                      className={`shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-[#4b5563]'
                      }`}
                    />
                    {!collapsed && <span className="truncate">{label}</span>}
                    {badge ? (
                      collapsed ? (
                        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                      ) : (
                        <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full grid place-items-center text-[11px] font-bold bg-red-500/15 text-[#b91c1c]">
                          {badge}
                        </span>
                      )
                    ) : null}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="mt-auto border-t border-black/[0.06] px-3 pt-3 pb-4 flex flex-col gap-1.5">
          {!collapsed && (
            <span className="px-3.5 pb-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b7280]">
              Système
            </span>
          )}
          <Link
            to="/admin/parametres"
            title={collapsed ? 'Paramètres' : undefined}
            className={itemClass(active === 'settings')}
            onClick={() => {
              onNav('settings')
              onClose()
            }}
          >
            <Settings
              size={18}
              className={`shrink-0 ${active === 'settings' ? 'text-white' : 'text-[#4b5563]'}`}
            />
            {!collapsed && <span>Paramètres</span>}
          </Link>

          <div
            title={collapsed ? `${username} — ${user?.email ?? ''}` : undefined}
            className={`flex items-center ${
              collapsed ? 'justify-center p-1.5' : 'gap-2.5 py-2 pl-2 pr-3'
            } bg-white/55 rounded-2xl border border-white/70 my-1 min-w-0`}
          >
            <span className="w-8 h-8 rounded-full shrink-0 grid place-items-center text-[11px] font-bold text-white bg-[var(--primary)] shadow-[0_2px_8px_var(--primary-glow)]">
              {initials}
            </span>
            {!collapsed && (
              <div className="min-w-0 leading-tight">
                <b className="block text-xs font-semibold truncate text-[#161616]">{username}</b>
                <small className="block text-[11px] font-medium text-[#4b5563] truncate">
                  {user?.email ?? user?.role.role_name ?? ''}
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
            <LogOut size={18} className="shrink-0 text-[#4b5563]" />
            {!collapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
