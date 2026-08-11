const express = require('express')
const UserModal = require('../model/loginSchema')
const controls = require('../controllers/loginControl')

const router = express.Router();


//Signup
router.post('/signup',controls.SignupUser)


//Login
router.get('/login',controls.LoginUser)

module.exports = router;