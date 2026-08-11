import { useState } from "react"


function Login(){
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const handleSubmit = (e)=>{
        e.preventDefault();
    }

    return(
        <div className="row">
            <div className="col-6 cont-login h-50">
                
                <form className="d-flex flex-column align-items-center h-100 w-100 justify-content-center">
                    <h1 className="mt-5 header">LOGIN</h1>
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
                    <input  type="submit" className=" btn-success btn w-75 justify-self-end mt-auto mb-5 p-2"></input>
                </form>
            </div>
        </div>
    )
}
export default Login