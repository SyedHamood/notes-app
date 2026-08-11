import { UserContext } from "./UserContext";
import { useContext, useReducer } from "react";

export const useUserContext = () => {
    const context =  useContext(UserContext);

    if(!context) {
    throw Error('useAuthContext must be used inside an AuthContextProvider')
    }

    return context
    
};