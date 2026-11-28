import { Outlet } from "react-router"
import AdminLayout from "../../layout/AdminLayout"



function Admin() {
  return (
    <AdminLayout>
        <Outlet/>
    </AdminLayout>
  )
}

export default Admin