import { createBrowserRouter, RouterProvider } from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Admin from "./pages/admin/Admin"

const router = createBrowserRouter([
  {
    path:"/admin",
    element:<Admin/>,
    children:[
      {
        index:true,
        // element:<div>Admin</div>
      }
    ]
  },

  {
    index:true,
    element:<Landing/>
  },
  {
    path:"/login",
    element:<Login/>
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App