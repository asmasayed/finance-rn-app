import sql from "../config/db.js"

export const deleteTransactions=async(req,res)=>{
    try{
        const {id}=req.params
        if(!id){
            return res.status(400).json({message:"Transaction ID is required"})
        }
        const transaction=await sql`
            DELETE FROM transactions WHERE id=${id} RETURNING * 
        `
        if(transaction.length===0){
            return res.status(404).json({message:"Transaction not found"})
        }
        res.status(200).json({message:"Transaction deleted successfully"})
    }catch(error){
        res.status(500).json({message:"Server error"})
    }
}