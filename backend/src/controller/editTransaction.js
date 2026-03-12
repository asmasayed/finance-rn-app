import sql from "../config/db.js"
export const editTransaction=async(req,res)=>{
    try{
        const {id}=req.params
        if(!id) return res.status(400).json({message:"Transaction ID is required"})
        const {title,amount,category}=req.body
        if(!title || amount==null || !category){
            return res.status(400).json({message:"Please enter all fields"})
        }
        const transaction=await sql`
            UPDATE transactions SET title=${title}, amount=${amount}, category=${category} 
            WHERE id=${id} RETURNING *
        `
        if(transaction.length===0){
            return res.status(404).json({message:"Transaction not found"})
        }
        res.status(200).json(transaction[0])
    }catch(error){
        res.status(500).json({message:"Server error"})
    }
}