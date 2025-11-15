const express = require("express");
const { login, forgetpassword, resetPassword, 
    // signup 
} = require("../controller/adminController");
const adminRoute=express.Router();

adminRoute.post('/login',login)
adminRoute.post('/forgetpassword',forgetpassword)
adminRoute.get('/resetpassword/:token',resetPassword)
// adminRoute.post('/signup',signup)

module.exports=adminRoute;