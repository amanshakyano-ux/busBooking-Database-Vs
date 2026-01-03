const express = require("express")
const router = express.Router()

const controller = require('../controller/paymentController.js')

router.get("/",controller.getAllPayents)
router.post("/",controller.addPaymentDetails)

module.exports = router;