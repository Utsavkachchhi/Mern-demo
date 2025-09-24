const {validationResult} = require('express-validator');

const handleValidationErrors = (req,res,next) => {

    const errors = validationResult(req);
    console.log(errors);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            status : 400,
            success: false,
            message: errors.array().map(err => err.msg).join(' && ') || "Validation Error",
         });
    }
    next();
}

module.exports = handleValidationErrors;