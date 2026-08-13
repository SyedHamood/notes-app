import { useState } from "react"
import {signupHook} from '../src/context/signupHOOK'
import { redirect } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Signup(){
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const {signup,error,loading} = signupHook()

    const [submit,setSubmit] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e)=>{
        e.preventDefault();
        
        const success = await signup(email,password)
        if(success){
            navigate('/see-notes')
        }
        
    }

    return(
        <div className="row">
            <div className="col-6 cont-login h-50">
                
                <form onSubmit={handleSubmit} className="d-flex flex-column align-items-center h-100 w-100 justify-content-center">
                    <h1 className="mt-5 header">SIGNUP</h1>
                    <div className="w-75 d-flex flex-column mt-2">
                        <label htmlFor="email">Email</label>
                        <input 
                        onChange={(e)=>setEmail(e.target.value)}
                        value={email}
                        className="w-100 input-log mt-2" type="text" id="email" name="email"></input>
                    </div>
                    <div className="w-75 d-flex flex-column mb-3 mt-4">
                        <label htmlFor="password">Password</label>
                        <input 
                        
                        className="w-100 input-log mb-2" 
                        type="password" 
                        id="password" name="password"
                        onChange={(e)=>setPassword(e.target.value)}
                        value={password}></input>
                        
                    </div>
                    <input  type="submit" className=" btn-success btn w-75 justify-self-end mt-auto mb-5 p-2" disabled={loading}></input>
                </form>
                {error &&
                <div className="bg-danger opacity-40 col-6 rounded-pill text-center p-2 ms-auto me-auto my-3 error"><span className="text-light fw-bold">{error}</span></div>}
                
            </div>
            
            
        </div>
    )
}
export default Signup