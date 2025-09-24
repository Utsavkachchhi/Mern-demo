const jwt = require("jsonwebtoken");
const {errorResponse} = require("../utils/response");
const User = require('../schema/User');
const { default: mongoose } = require("mongoose");

const authenticatedUser = async(req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return errorResponse(res, "Token is not provided", 401);
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const user = await User.findById(new mongoose.Types.ObjectId(decoded.id));
        
         if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("error", err);
        return errorResponse(res, "Token is invalid or expired" || err, 401);
    }
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        try {
            if (!roles.includes(req.user.role)) {
                return errorResponse(res, "You are not authorized to access this resource", 403);
            }
            next();
        } catch (error) {
            return errorResponse(res, error.message || "Authorization error", 500);
        }
    };
};

module.exports = {authenticatedUser, authorizeRoles};
