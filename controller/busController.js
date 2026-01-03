
const db = require('../utils/db-connection')

getAllBusSeats =(req,res)=>{
     const {id} = req.params;
       
     if (!id) {
        return res.status(400).json({
            success: false,
            message: "Bus id is required"
        });
    }

    const getQuery = `SELECT busName, seats FROM buses WHERE id=? `
    db.execute(getQuery,[id],(err,result)=>{
        if(err){
               
            return res.status(500).send(err.message)
            
        }
       
        if(result.length === 0)
        {
           return res.status(404).json({
                message:`Sorry, there is no bus registered with id - ${id}`,
                success:false
            })
        }
      return  res.status(200).json({
            success:true,
             bus :result[0]
        })
    })
}
addingNewBus = (req,res)=>{
     const {busName,seats} = req.body;
      if(!busName || !seats)
        {
            return res.status(400).json({
                success:false,
                message:"Name and seat Number are required"
            })
            
        }

     const busQuery = `INSERT INTO buses(busName,seats) VALUES(?,?)`
     db.execute(busQuery,[busName,seats],(err,result)=>{
        
        
            if(err){
            return res.status(500).json({
                success:false,
                message:err.message
            })
            }
       
           console.log("Value has been added")
            res.status(201).json({
                message:`Bus ${busName} added Successfully `  
              
            })
        })
     
}

module.exports = {
    getAllBusSeats,
    addingNewBus
}