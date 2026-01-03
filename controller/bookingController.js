const db = require("../utils/db-connection.js")

const addBooking = (req,res) =>{
    const {bookingDate,bookingType} = req.body;
    if(!bookingDate || !bookingType)
        {
            return res.status(400).json({message:"Both field mandatory"})
        }
    const bookingQuery = `INSERT INTO bookings(bookingDate,bookingType) VALUES(?,?)`

    db.execute(bookingQuery,[bookingDate,bookingType],(err)=>{
        if(err)
        {
            return res.status(500).json({message:err.message})
        }
        
        return res.status(201).json({message:`on date ${bookingDate} for ${bookingType} class booking booked!!`})
    })

}

const getAllBooking = (req,res)=>{
    const getQuery = `SELECT * FROM bookings`
    db.execute(getQuery,(err,result)=>{
     if(err)
     {
        return res.status(500).json({message:err.message})
     }
     if(result.length === 0) return res.status(404).json({message:"Booking List is empty"})

        return res.status(200).json({
            totalBooking:result.length,
            result : result
        })
    })
}

const getBookingById = (req,res)=>{
    const{id} = req.params;
    if(!id)
    {
        return res.status(400).json({message:"Id number is mendatory for fatching booking details"})
    }
    if(isNaN(id))
    {
        return res.status(400).json({message:"Id number should be integer form"})
    }

    const bookingIdQuery = `SELECT bookingDate,bookingType FROM bookings WHERE id = ?`

    db.execute(bookingIdQuery,[id],(err,result)=>{
        if(err)
        {
            return res.status(500).json({
                success:false,
                message:err.message
            })
        }
        if(result.length === 0)
        {
            return res.status(404).json({message:`By this id ${id} there is no booking regestered!!`})
        }

        return res.status(200).json({
            message:`Below the details of customer with the id ${id}`,
            result
        })
    })
}


module.exports = {
    getBookingById,
    getAllBooking,
    addBooking
}