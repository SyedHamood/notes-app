const UserSchema = require('../model/loginSchema')
const jwt = require('jsonwebtoken')

const create_token = (_id)=>{
    return jwt.sign({_id},process.env.SECRET,{expiresIn:'3d'})
}

async function SignupUser(req,res){
    const {email,password} = req.body
    console.log(req.body)
    try{
        const user = await UserSchema.signup(email,password)

        const token = create_token(req.body._id)
        res.status(200).json({user,token})
        

    }catch(err){
        
        res.status(400).json({error:err.message})
    }
}
async function LoginUser(req,res){
    const {email,password} = req.body

    try{
        const user = await UserSchema.login(email,password)
        const token = create_token(req.body._id)
        res.status(200).json({user,token})

    }catch(err){
        res.status(400).json({error:err.message})
    }
}
module.exports = {
    SignupUser,
    LoginUser
}

