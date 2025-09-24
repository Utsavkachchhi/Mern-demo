const express = require("express");
const router = express.Router();

const {registerUser, login} = require("../controller/userController");
const { registerUserValidator } = require("../middleware/schemaValidators.js/userValidators");
const handleValidationErrors = require("../middleware/handleValidation");

router.post("/register",
    registerUserValidator,handleValidationErrors, registerUser);
router.post("/login", login);

module.exports = router;
