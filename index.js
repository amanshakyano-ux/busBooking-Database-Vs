 const express = require('express')
 const app = express()

 const db = require('./utils/db-connection.js')

 app.use(express.json())

 const userRoutes = require('./routes/usersRoutes.js')
 const busRoutes = require('./routes/busesRoutes.js')
 const bookingRoutes = require('./routes/bookingsRouter.js')
const paymentRoutes = require('./routes/paymentsRouter.js')

app.use("/users",userRoutes)
app.use("/buses",busRoutes)
app.use('/bookings',bookingRoutes)
app.use("/payments",paymentRoutes)


 app.listen(3000,()=>{
    console.log("server is running")
 })