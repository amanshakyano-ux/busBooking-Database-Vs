const express = require('express')
const router = express.Router()
const controller = require("../controller/bookingController.js")

router.get("/:id",controller.getBookingById)
router.get("/",controller.getAllBooking)
router.post("/",controller.addBooking)
 
// router.post()



module.exports = router;