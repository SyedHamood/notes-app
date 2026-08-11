const Note = require('../model/model')

//Send
const send = (req,res)=>{
    Note.find()
        .then((result)=>{
            console.log('notes retreived')
            res.status(200).json(result);
        }).catch((err) => {
            console.log(err);
            res.status(500).json({ error: err.message });
        });
}

//Create new note

const create = (req,res)=>{
    console.log("CREATE REACHED");
    const Notes = Note({
        title:req.body.title,
        content:req.body.content
    })
    Notes.save()
        .then((result) => {
            console.log('sent');
            res.status(201).json(result);
        })
        .catch((err) => {
            console.log(err);
            res.status(500).json({ error: err.message });
        });
}

//Get specific note
const get_noteByID = (req, res) => {
    Note.findById(req.params.id)
        .then((result) => {
            if (!result) {
                return res.status(404).json({ error: "Note not found" });
            }
            console.log('got note')
            res.status(200).json(result);
        })
        .catch((err) => {
            res.status(500).json({ error: err.message });
        });
};

//Deleting

const dlt = (req, res) => {
    Note.findByIdAndDelete(req.params.id)
        .then((result) => {
            if (!result) {
                return res.status(404).json({ error: "Note not found" });
            }

            res.status(200).json(result);
        })
        .catch((err) => {
            res.status(500).json({ error: err.message });
        });
};
module.exports = {
    send,
    create,
    get_noteByID,
    dlt
}