const mysql = require("mysql2")

const connection = mysql.createConnection(
    {
        user:"root",
        host:"localhost",
        password:"972013",
        database:"busbooking"
    }
)

connection.connect((err)=>{
    if(err){
        console.log(err.message)
        // connection.end();
        return;
    }


    const payemntCreationQuery = `CREATE TABLE IF NOT EXISTS payments(
    id INT AUTO_INCREMENT PRIMARY KEY,
    method VARCHAR(20),
    paidAmt INT   )`

    connection.execute(payemntCreationQuery,(err)=>{
         if(err)
        {
            console.log(err.message);
             
            return;
        }
        console.log("Payment Table is created")
    })
     const bookingCreationQuery = `CREATE TABLE IF NOT EXISTS bookings(
     id INT AUTO_INCREMENT PRIMARY KEY,
     bookingDate DATE,
     bookingType VARCHAR(20))`
     connection.execute(bookingCreationQuery,(err)=>{
        if(err)
        {
            console.log(err);
            connection.end();
            return;
        }
        console.log("Booking Table is created")
     })
    const busesCreationQuery = `CREATE TABLE IF NOT EXISTS buses(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busName VARCHAR(20),
    seats INT)`
    connection.execute(busesCreationQuery,(err)=>{
        if(err)
        {
            console.log(err);
            connection.end();
            return;
        }
        console.log("BUS Table created")
    })
    const usersCreationQuery = `CREATE TABLE IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    phone INT (20)
    )`
  
    connection.execute(usersCreationQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log("User Table created")
    })


})
 module.exports = connection;