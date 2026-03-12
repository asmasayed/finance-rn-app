import sql from "../config/db.js"
export const getSummary=async(req,res)=>{
    try {
        const {user_id}=req.params
        if(!user_id){
            return res.status(400).json({message:"User ID is required"})
        }
        const balance=await sql`
            SELECT COALESCE(SUM(amount),0) AS balance FROM transactions WHERE user_id=${user_id}
        `
        const income=await sql`
            SELECT COALESCE(SUM(amount),0) AS income FROM transactions WHERE user_id=${user_id} AND amount>0
        `
        const expenses=await sql`
            SELECT COALESCE(SUM(amount),0) AS expenses FROM transactions WHERE user_id=${user_id} AND amount<0
        `
        res.status(200).json({
            balance:balance[0].balance || 0,
            income:income[0].income || 0,
            expenses:expenses[0].expenses || 0
        })
        } catch (error) {
        res.status(500).json({message:"Server error"})
        console.error(error)    }
}