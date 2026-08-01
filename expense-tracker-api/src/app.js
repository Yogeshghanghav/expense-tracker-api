const express = require("express");
const expenseRoutes = require("./routes/expenseRoutes");
const app = express();
const{
    notFoundHandler,
    errorHandler
} =require("./middleware/errorHandler");
app.use(express.json());
app.use("/expenses",expenseRoutes);
app.get("/health",(req , res) => {
    res.status(200).json({
        success: true,
        message:"Api is running"
    });
});
app.use(notFoundHandler);
app.use(errorHandler);
module.exports = app;