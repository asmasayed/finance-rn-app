import "dotenv/config";
import express from "express";
import {initDB} from "./config/db.js";
import transactionRoutes from "./routes/transactionRoutes.js";

const app=express();
const PORT=5001;

app.use(express.json());

app.get("/favicon.ico",(req,res)=>{
    res.status(200).end()
})

app.use("/api/transactions",transactionRoutes)
initDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("Server is running on port "+PORT);
    })
    }
)

