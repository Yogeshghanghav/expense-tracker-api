const express = require("express");
const{
    addExpense,
    getExpenses,
    getExpensesByCategory,
    getExpensesSummary,
    deleteExpense
}=require("../controllers/expenseController");
const router = express.Router();
router.post("/",addExpense);
router.get("/",getExpenses);
router.get("/summary",getExpensesSummary);
router.get("/category/:category",getExpensesByCategory);
router.delete("/:id",deleteExpense);
module.exports=router;