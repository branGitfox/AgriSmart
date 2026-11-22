import { createBrowserRouter, RouterProvider } from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"

const router = createBrowserRouter([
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