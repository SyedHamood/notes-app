    const Note = require('../model/model')
    const jwt = require('jsonwebtoken')
    const UserSchema = require('../model/loginSchema')

    //middleware
    const auth = async (req,res,next)=>{
        const {authorization} = req.headers

        if(!authorization){
            return res.status(401).json({error:'Auth Token Reuired'})
        }

        const token  = authorization.split(' ')[1]
        try{    
            const {_id} = jwt.verify(token,process.env.SECRET)

            req.user = await UserSchema.findOne({_id}).select('_id')
            next()

        }catch(error){
            res.status(401).json({error:'Auth token verification failed'})
        }
    }



    //Send
    const send = (req,res)=>{
        const userId = req.user._id;

        Note.find({user:userId})
            .then((result)=>{
                // console.log('result:', result['0.user'].user)
                // console.log('UserId:', userId.toString(),'\n')
                res.status(200).json(result);
            }).catch((err) => {
                console.log(err);
                res.status(500).json({ error: err.message });
            });
    }

    //Create new note

    const create = (req,res)=>{
        console.log("NOTE CREATED");
        const Notes = Note({
            title:req.body.title,
            content:req.body.content,
            user:req.user._id
        })
        Notes.save()
            .then((result) => {
                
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
        dlt,
        auth
    }