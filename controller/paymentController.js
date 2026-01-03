const db = require('../utils/db-connection')



const getAllPayents = (req,res)=>{
    const allPayementQuery = `SELECT * FROM payments`
    db.execute(allPayementQuery,(err,result)=>{
     if(err)
     {
        return err.message;
     }

     if(result.length === 0)
     {
        return res.status(404).json({
            status:false,
            message:"There is no pyments"
        })
     }
     return res.status(200).json({
        totalPayments : result.length,
        result:result
     })
    })
}


const addPaymentDetails =(req,res)=>{
       const{method,paidAmt} = req.body;
          if(!method ||!paidAmt){ 
            return res.status(400).json({
                message:"Both fields are mandatory"
            })
        } 
         
       const paymentsQury = `INSERT INTO payments (method,paidAmt) VALUES(?,?)`
       
       db.execute(paymentsQury,[method,paidAmt],(err,result)=>{
       if(err)
       {
        return res.status(500).json({
            success:false,
            message:err.message
        })

       }
      
      
         return res.status(201).json({
            status:true,
            message:`Your trasaction of amount ${paidAmt} submitted successfully `
         })

       })
}


module.exports= {getAllPayents,addPaymentDetails}