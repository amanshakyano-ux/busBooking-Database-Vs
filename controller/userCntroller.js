
const db = require('../utils/db-connection')

const getAllUser = (req,res)=>{
    const getQuery = `SELECT * FROM users`
    db.execute(getQuery,(err,result)=>{
         
        if(err){
            return res.status(500).json({
                message:"Error happend"
                
            })
        }
        if(result.length === 0){
            return res.status(404).json({
                message:"Sorry, There is no user"
            
            })
        }

        res.status(200).json({ 
            success:true,
            totalEntries:result.length,
            result
    })

        })
    }


 
const addUser = (req,res)=>{

    const {name,phone}  = req.body

    const sql = `INSERT INTO users (name,phone) VALUES(?,?)`

    db.execute(sql,[name,phone],(err,result)=>{
        if(err){
            return res.status(500).send(err.message)
        }
        if(!name || !phone)
        {
            res.status(400).json({
                success:false,
                message:"Name and phone are required"
            })
        }
         
        console.log("Value has been added")

        res.status(200).send(`The data of user ${name} added`)
    })
}

module.exports = {
    getAllUser,
    addUser
}