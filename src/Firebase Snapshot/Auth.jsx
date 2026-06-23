import React, { useEffect } from 'react'
import { auth, provider } from './config'
import { signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { useAuthState } from 'react-firebase-hooks/auth'

const Auth = () => {
    const [user, loading] = useAuthState(auth)
    const navigate = useNavigate()

    useEffect(() => {
        if (!loading && user) {
            navigate('/home') // ako je već ulogovan, ide odmah na home
        }
    }, [user, loading, navigate])

    const continueWithGoogle = async () => {
        try {
            await signInWithPopup(auth, provider)
            // user će se automatski detektovati preko useAuthState
        } catch (err) {
            console.error(err)
        }
    }

    if (loading) return <p>Loading...</p> // dok učitava user-a

    return (
        <div className='flex items-center justify-center h-screen'>
            <button
                className='p-4 w-[300px] rounded-md text-xl text-white font-bold bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer'
                onClick={continueWithGoogle}
            >
                Continue With Google
            </button>
        </div>
    )
}

export default Auth
