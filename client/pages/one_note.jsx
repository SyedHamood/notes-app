import { useParams } from "react-router-dom";
import { useEffect,useState } from "react"
import { useUserContext } from "../src/context/useUserContext";


function OneNote(){
    const [note,setNote] = useState(null)
    const { id } = useParams();
    const {user} = useUserContext();
    useEffect(()=>{
        const fetchNote = async()=>{
            if(!user){
                return
            }
            const response = await fetch(`/api/notes/${id}`,{
                headers:{
                    'Authorization' : `Bearer ${user.token}`
                }
            })
            const json = await response.json();

            if(response.ok){
                setNote(json)
            }
        
        }



        fetchNote()
    },[])
    
    return(
        <>
        {note == null ? <p className="display-5 m-5">Loading...</p>:
        
        <div className="row justify-content-center">
            <div className="col-10 m-5 rounded bg-light  py-2">
                <div  className="display-5 border-start border-danger border-5 px-2"><strong>{note.title}</strong></div>
                <p className="opacity-50 fst-italic mt-4 fs-6">
                        Last Changed:{" "}
                        {new Date(note.updatedAt).toLocaleString()}
                </p>
            </div>
            
            <div className="col-10  rounded bg-light text-cont">
                <p key={note._id} className="mt-3 details border-start border-danger border-5 px-2">{note.content}</p>
            </div>
            </div>}
            
        </>
            
    )
    
}
export default OneNote