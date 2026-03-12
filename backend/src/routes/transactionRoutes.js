import express from "express"
import { addTransaction } from "../controller/addTransactions.js";
import { viewTransactions } from "../controller/viewTransactions.js"; 
import { deleteTransactions } from "../controller/deleteTransactions.js"; 
import { editTransaction } from "../controller/editTransaction.js";
import { getSummary } from "../controller/getSummary.js";

const route=express.Router(); 
route.get("/:user_id",viewTransactions) 
route.post("/",addTransaction) 
route.delete("/:id",deleteTransactions)
route.put("/:id",editTransaction)
route.get("/summary/:user_id",getSummary)
export default route