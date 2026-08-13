import {useUserContext} from './useUserContext'
import { useState } from 'react'

export const signupHook = ()=>{
    const [error,setError] = useState(null)
    const [loading,setLoading] = useState(false)


    
    const { dispatch } = useUserContext();
    


    const signup = async (email,password)=>{
        setLoading(true)
        setError(null)

        const response = await fetch('/api/accounts/signup',{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({email,password})
        })

        const json = await response.json()

        if(!response.ok){
            setError(json.error)
            setLoading(false)
        }
        if(response.ok){
            setError(null)
            setLoading(false)

            localStorage.setItem('User',JSON.stringify(json))

            dispatch({type:'LOGIN',payload: json})
            return true
        }
    }
    return {signup,error,loading}
}
