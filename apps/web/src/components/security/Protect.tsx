import { useEffect, useState, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import api from '../../api/api'
import { Navigate } from 'react-router'
import { useAuth, type AuthenticatedUser } from '../../contexts/auth'

function Protect({children}:{children:ReactNode}) {
    const [isLoading, setIsLoading] = useState(true)
    const { user, setUser } = useAuth()

    useEffect(() => {
        let isMounted = true

        const getUser = async () => {
            if (user) {
                setIsLoading(false)
                return
            }

            if (!localStorage.getItem('access_token')) {
                setIsLoading(false)
                return
            }

            try {
                const { data } = await api.get<AuthenticatedUser>('/users/current')
                if (isMounted) {
                    setUser(data)
                }
            } catch {
                localStorage.removeItem('access_token')
                if (isMounted) {
                    setUser(null)
                    toast.error('Session expirée, veuillez vous reconnecter.')
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void getUser()
        return () => {
            isMounted = false
        }
    }, [setUser, user])

    if (isLoading) {
        return (
            <div className="fixed inset-0 grid place-items-center" role="status" aria-label="Vérification de la session">
                <Loader2 className="h-7 w-7 animate-spin text-violet-500" />
            </div>
        )
    }

    if (user) {
        return <>{children}</>
    }

    return <Navigate to="/login" replace />
}

export default Protect