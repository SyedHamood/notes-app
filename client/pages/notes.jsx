import { useEffect,useState } from "react"
import { Link } from "react-router-dom"
import { useNotesContext } from "../src/context/usenotecontext"
import Modal from "../src/comps/modal"

function Notes(){
    const {notes,dispatch} = useNotesContext()
    
    useEffect(()=>{
        const fetchNotes = async()=>{
            const response = await fetch('/api/notes')
            const json = await response.json();

            if(response.ok){
                dispatch({type:'SET_NOTE',payload:json})
            }
        
        }
        fetchNotes()
    },[])

    const deleteNote = async(id)=>{
        const response = await fetch(`/api/notes/${id}/delete`,{
            method:'DELETE'
        })
        const json = await response.json();
        if(response.ok){
            dispatch({type:'DELETE_NOTE',payload:id})
        }
    }
    
    return(
        <>
            <div className="notes">
                <div className="container-sm contains rounded p-0">
                {notes && notes.map((note)=>(
                    <div className="long p-3" key={note._id}>

                        <div className="d-flex align-items-center">

                            <Link
                                to={`/see-notes/${note._id}`}
                                className="text-decoration-none"
                            >
                                <span className="display-5 title-link">
                                    {note.title}
                                </span>
                            </Link>

                            <i
                                className="bi bi-trash-fill text-light ms-auto me-2" onClick={() => deleteNote(note._id)}
                            ></i>

                        </div>

                        <hr />

                    </div>
                ))}
                </div>
            </div>
        </>
    )
}
export default Notes