 const express = require('express')
 const router = express.Router()

 const usersController = require('../controller/userCntroller.js')
 router.get("/",usersController.getAllUser)
 router.post("/",usersController.addUser)

 module.exports = router;