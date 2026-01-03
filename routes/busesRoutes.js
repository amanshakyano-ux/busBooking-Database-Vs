const express = require('express')
const router = express.Router()
const busController = require('../controller/busController')

router.post("/",busController.addingNewBus)
router.get("/:id",busController.getAllBusSeats)



module.exports = router;