import { createContext, useReducer, useState } from "react";

export const UserContext = createContext();

export const UserFunc = (state,action)=>{
    switch(action.type){
        case "LOGIN":{
            return {user:action.payload}
        }
        case "LOGOUT":{
            return {user:null}
        }
        default:{
            return state
        }
    }
}

export const UserContextProvider = ({children})=>{
    const [user,dispatch] = useReducer(UserFunc,{
        user:null
    })

    return(
        <UserContext.Provider value={{user,dispatch}}>
            {children}
        </UserContext.Provider>
    )
}