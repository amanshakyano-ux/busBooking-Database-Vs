const express = require("express")
const mysql = require("mysql2")
const app = express()

const connection = mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"972013",
        database:"busBooking",
        
    }
)


 connection.connect( (err)=>{

    if(err){
        console.log(err)
        return;
    } 
    const usersTable =  ` CREATE TABLE Users(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(20)
        )`
    const busesTable = `CREATE TABLE Buses (
        id INT  PRIMARY KEY,
        busNumber VARCHAR(20),
        totalSeats INT,
        availableSeats INT 
        )`
        const bookingsTable = `  CREATE TABLE Bookings (
        id INT  PRIMARY KEY,
        seatnumber INT
        )`
    const paymentsTable = `CREATE TABLE Payments (
            id INT  PRIMARY KEY,
            amountPaid DECIMAL(10,2),
            paymentStatus VARCHAR(50)
        )`
      


        connection.execute(paymentsTable,(err)=>{
        if(err){
            console.log(err)
            connection.end()
            return;
        }
        console.log("  Payment  Table has been created!!")
    })
        connection.execute(bookingsTable,(err)=>{
        if(err){
            console.log(err)
            connection.end()
            return;
        }
        console.log(" Booking   Table has been created!!")
    })
        connection.execute(busesTable,(err)=>{
        if(err){
            console.log(err)
            connection.end()
            return;
        }
        console.log("  Bus  Table has been created!!")
    })
        connection.execute(usersTable,(err)=>{
        if(err){
            console.log(err)
            connection.end()
            return;
        }
        console.log("User Table has been created!!")
    })
 }
)

app.get("/",(req,res)=>{
    res.send("hii")
})

app.listen(3000,( )=>{
    console.log("server is running")
})