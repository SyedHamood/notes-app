import { createContext, useReducer } from "react";

export const NoteContext = createContext();

const noteReducer = (state,action)=>{
    switch (action.type){
        case "SET_NOTE":
            return{
                notes:action.payload
            }
        case 'CREATE_NOTE':{
            return{
                notes:[action.payload,...state.notes]
            }
        }
        case 'DELETE_NOTE':{
            return {
                notes: state.notes.filter(note => note._id !== action.payload)
            };
        }
        default:
            return state
    }
}

export const NoteContextProv = ({ children })=>{
    const [state,dispatch] = useReducer(noteReducer,{
        notes:null
    })

    return(
        <NoteContext.Provider value={{...state,dispatch}}>
            { children }
        </NoteContext.Provider>
    )
} 