
import Header from '../components/ui/Header'
import Sidebar from '../components/ui/Sidebar'

function AdminLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="flex min-h-screen bg-[#f0faf2] text-[#1c2b24] antialiased font-sans">
        <Sidebar   active={'overview'}
  onNav={() => null}
  open = {true}
  onClose={() => null}
  collapsed={false}
  onToggleCollapse={() => null}
  onLogout ={() => null} />
    <div className="flex-1 min-w-0 lg:ml-72">
        <Header onMenu={() => null} notifs={[]} setNotifs={() => null} />
    </div>

        {children}
    </div>
  )
}

export default AdminLayout