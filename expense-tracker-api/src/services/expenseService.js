const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../data/expenses.json");
function getAllExpenses(){
    if (!fs.existsSync(filePath)){
        fs.writeFileSync(filePath,JSON.stringify([],null,2));

    }
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
}
function saveExpenses(expenses){
    fs.writeFileSync(filePath,JSON.stringify(expenses,null,2));
}
module.exports = {
    getAllExpenses,
    saveExpenses
};