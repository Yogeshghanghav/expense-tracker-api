const { v4: uuid} = require("uuid");
const {
getAllExpenses,
saveExpenses
} = require("../services/expenseService");
function addExpense(req , res){
    const{title, amount, category, date} = req.body;
    if(!title?.trim()||
    !category?.trim() ||
     !date ||
    typeof amount !== "number" || amount<=0
     ){
        return res.status(400).json({
            success: false,
            message: "Please provide valid expense details."
        });
    }
    const expenses = getAllExpenses();
    const newExpense ={
        id: uuid(),
        title,
        amount : Number(amount),
        category,
        date
    };
    expenses.push(newExpense);
    saveExpenses(expenses);
    res.status(201).json({
        success: true,
        data: newExpense
    });
}
function getExpenses(req , res){
    const expenses = getAllExpenses();
    const { category } = req.query;
    let result = expenses;
    if(category){
        result = expenses.filter((expense)=> {
        return expense.category.toLowerCase() === category.toLowerCase();
    });
}

    res.json({
        success: true,
        count: expenses.length,
        data: result
    });
}
function getExpensesByCategory(req , res){
    const{category} = req.params;
    const expenses = getAllExpenses();
    const filteredExpenses = expenses.filter(expense =>expense.category.toLowerCase()=== category.toLowerCase());
    res.json({
        success: true,
        count: filteredExpenses.length,
        data:filteredExpenses
    });
}
function getExpensesSummary(req , res){
    const expenses=getAllExpenses();
    const totalAmount = expenses.reduce((total,expense) => {
        return total + expense.amount;
    }, 0);
    const categorySummary = {};
    expenses.forEach((expense) => {
        if(!categorySummary[expense.category]){
            categorySummary[expense.category] = 0;
        }
        categorySummary[expense.category] += expense.amount;
    });
    res.json({
        success: true,
        totalExpenses: totalAmount,
        categorySummary
    });
}
function deleteExpense(req , res){
    const {id}=req.params;
    const expenses = getAllExpenses();
    const updatedExpenses=expenses.filter(expense => expense.id !== id);
    if(updatedExpenses.length === expenses.length){
        return res.status(404).json({
            success: false,
            message: " expense not found"
        });
    }
    saveExpenses(updatedExpenses);
    res.json({
        success: true,
        message: "Expense deleted Successfully"
    });
}
module.exports={
    addExpense,getExpenses,getExpensesByCategory,getExpensesSummary,deleteExpense
}