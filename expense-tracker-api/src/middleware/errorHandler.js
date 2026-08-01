function notFoundHandler(req, res, next){
    res.status(404).json({
        success:false,
        message:"Route not found"
    });
}
function errorHandler(err,req,res,next){
    if(err instanceof SyntaxError && err.status === 400 && "body" in err){
        return res.status(400).json({
            success:false,
            message: " Invalide JSON in Request body"
        });
    }
    res.status(err.status || 500).json({
        success:false,
        message: err.message || "something went wrong"
    });
}
module.exports ={
    notFoundHandler,
    errorHandler
}