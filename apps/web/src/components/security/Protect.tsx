import  {  useEffect, useState, type ReactNode } from 'react'

import api from '../../api/api'
import { Navigate } from 'react-router'


function Protect({children}:{children:ReactNode}) {
    const [isConnected, setIsConnected] = useState<boolean|null>(null)
   
    const getUser = async () => {
        try{
            await api.get('/users/current')
            .then(() => setIsConnected(true))
            .catch(() =>setIsConnected(false) )
        }catch(err){
            setIsConnected(false)
        }
    }

   
    useEffect( () => {
        getUser()
    }, [])

    if(isConnected===null){
        return <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin  self-center absolute top-1/2 left-1/2" />
    }

   if(isConnected){return<>{children}</>}

   return <Navigate to={'/login'}/>



}

export default Protect