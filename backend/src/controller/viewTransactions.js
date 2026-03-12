import sql from "../config/db.js"
export const viewTransactions=async (req,res)=>{
    try {
        const{user_id}=req.params
        if(!user_id){
            return res.status(400).json({message:"User ID is required"})
        }
        const transactions=await sql`
            SELECT * FROM transactions WHERE user_id=${user_id} ORDER BY created_at DESC
        `
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({message:"Server error"});
        process.exit(1)
    }
} 