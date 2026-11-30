import { createBrowserRouter, RouterProvider } from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Admin from "./pages/admin/Admin"
import Overview from "./pages/admin/Overview"
import Exploitation from "./pages/admin/Exploitation"
import Plot from "./pages/admin/Plot"
import NotFound from "./components/ui/NotFound"

const router = createBrowserRouter([
  {
    path: "/admin",
    element: <Admin />,
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: "exploitation",
        element: <Exploitation />,
      },
      {
        path: "parcelles",
        element: <Plot />,
      },
    ],
  },
  {
    index: true,
    element: <Landing />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path:'*',
    element: <NotFound />
  }

])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App