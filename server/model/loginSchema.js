const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

const Schema = mongoose.Schema




const LoginSchema = Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true    
    }
})

LoginSchema.statics.login = async function(email,password){
    if(!email || !password){
        throw Error('All Feilds must be Filled')
    }
    const exists = await this.findOne({email})
    if(!exists){
        throw Error('Email not Found')
    }
    const match = await bcrypt.compare(password,exists.password)
    if(!match){
        throw Error("Incorrect Password")
    }
    return exists
}

LoginSchema.statics.signup = async function(email,password){
    if(!email || !password){
        throw Error('All Feilds must be Filled')
    }
    if(!validator.isEmail(email)){
        throw Error('Invalid Email')
    }
    if(!validator.isStrongPassword(password,{
        minSymbols:0,
        minUppercase:0,
        minLength:6,
        minLowercase:0
    })){
        throw Error('Password too weak')
    }
    const exists = await this.findOne({email})
    if(exists){
        throw Error('Email already in use')
    } 

    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password,salt)

    const user = await this.create({email,password:hash})

    return user
}

module.exports = mongoose.model('UserSchema',LoginSchema)