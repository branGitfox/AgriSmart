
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

        {children}
    </div>
  )
}

export default AdminLayout