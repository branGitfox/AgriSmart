import { createBrowserRouter, RouterProvider } from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import VerifyOtp from "./pages/VerifyOtp"
import ForgotPassword from "./pages/ForgotPassword"
import Admin from "./pages/admin/Admin"
import Overview from "./pages/admin/Overview"
import Exploitation from "./pages/admin/Exploitation"
import Plot from "./pages/admin/Plot"
import Data from "./pages/admin/Data"
import RecommendationsPage from "./pages/admin/Recommendations"
import Alerts from "./pages/admin/Alerts"
import History from "./pages/admin/History"
import SettingsPage from "./pages/admin/Settings"
import NotFound from "./components/ui/NotFound"
import Protect from "./components/security/Protect"
import { Toaster } from "react-hot-toast"
import { AuthProvider } from "./contexts/AuthContext"

const router = createBrowserRouter([
  {
    path: "/admin",
    element: <Protect><Admin /></Protect>,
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
      {
        path: "donnees",
        element: <Data />,
      },
      {
        path: "recommandations",
        element: <RecommendationsPage />,
      },
      {
        path: "alertes",
        element: <Alerts />,
      },
      {
        path: "historique",
        element: <History />,
      },
      {
        path: "parametres",
        element: <SettingsPage />,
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
    path: "/verification-code",
    element: <VerifyOtp />,
  },
  {
    path: "/mot-de-passe-oublie",
    element: <ForgotPassword />,
  },
  {
    path:'*',
    element: <NotFound />
  }

])

function App() {
  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}

export default App