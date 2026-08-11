import { NoteContext } from "./context";
import { useContext } from "react";

export const useNotesContext = ()=>{
    const context = useContext(NoteContext)
    if(!context){
        throw Error("NO CONTEXT")
    }
    return context
}