const express = require('express')
const mongoose = require('mongoose')
const router = require('./routes/notes')
const Logrouter = require('./routes/loginRoutes')

require('dotenv').config();

const app = express()

mongoose.connect(process.env.DB_URI)
    .then((result)=>{
        console.log('Connected to DB')
        app.listen(process.env.PORT)
    })


app.use(express.json());
app.use('/api/notes',router)
app.use('/api/accounts',Logrouter)

app.get('/',(req,res)=>{
    res.send('HOME PAGE')
})
