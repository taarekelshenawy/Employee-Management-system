const ApiError = require('../utils/appError');



const sendErrorforDev=(err,res)=>{
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        status: "fail",
        err: {
            message: err.message,
            statusCode,
            statusText: err.statusText,
            stack: err.stack,
        },
    });
}
const sendErrorforProd=(err,res)=>{
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        status: "fail",
        err: {
            message: err.message,
            statusText: err.statusText,
        },
    });
}




const globalError =(err,req,res,next)=>{

    if(process.env.NODE_ENV === 'development'){
        sendErrorforDev(err,res)
    }else{
        sendErrorforProd(err,res)
    }
}

module.exports=globalError;