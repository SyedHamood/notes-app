import { useState } from "react";
import Modal from "../src/comps/modal";
import { useUserContext } from "../src/context/useUserContext";

function NoteForm(){
    const [showModal,setShowModal] = useState(false)
    const {user} = useUserContext();
    async function handleSubmit(e) {
        e.preventDefault();
        if(!user){
            return
        }
        const title = e.target.elements.title.value;
        const content = e.target.elements.content.value;
        
            const response = await fetch('api/notes/create/post',{
                method : 'POST',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization' : `Bearer ${user.token}`
                },
                body:JSON.stringify({
                    title:title,
                    content:content
                })
            })
        const data = await response.json();

        if (response.ok) {
            setShowModal(true)
            console.log("Note created:", data);
            e.target.elements.title.value = ''
            e.target.elements.content.value = ''
        } else {
            console.log("Error:", data);
        }
    }

    return(
        <>
        <div className="row justify-content-center">
            <form className=" col-10 mt-5" onSubmit={handleSubmit}>
                 <div className="mb-3">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input type="text" className="form-control" id="title" aria-describedby="titleHelp" name="title" required={true}></input>
                    <div id="titleHelp" className="form-text">Your Note Title</div>
                </div>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Your Note</label>
                    <textarea type="text" className="form-control" id="content" aria-describedby="titleHelp" name='content' required={true} style={{height:'60vh'}}></textarea>
                    <div id="titleHelp" className="form-text">Your Note Title</div>
                </div>
                <input className="btn btn-danger my-5" type="submit"></input>
            </form>
        </div>
        {showModal && (
            <Modal setShowModal={setShowModal} />
        )}
        </>
    )
};
export default NoteForm;