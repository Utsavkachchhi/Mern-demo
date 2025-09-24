const { body } = require("express-validator");

const registerUserValidator = [
    body("name")
        .trim()
        .notEmpty().withMessage("Name is required")
        .isLength({ min: 2 }).withMessage("Name must be at least 2 characters long")
        .isLength({ max: 50 }).withMessage("Name can't exceed 50 characters"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email address")
        .normalizeEmail(),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),

    body("role")
        .optional()
        .isIn(["admin", "customer"]).withMessage("Role must be either 'admin' or 'customer'"),
];

module.exports = {
    registerUserValidator,
};
