import sql from "../config/db.js"
export const addTransaction=async (req,res)=>{
    try {
        const {title,amount,category,user_id}=req.body
        if(!title || amount==null || !category || !user_id){
            return res.status(400).json({message:"Please enter all fields"})
        }
        const transaction = await sql`
            INSERT INTO transactions(title,amount,category,user_id)
            VALUES(${title},${amount},${category},${user_id})
            RETURNING *
        `
        res.status(201).json(transaction[0])
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}