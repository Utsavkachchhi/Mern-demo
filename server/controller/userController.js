const bcrypt = require("bcrypt");
const { errorResponse, successResponse } = require("../utils/response");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");
const { findUserByEmail, createUser } = require("../services/userServices");

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) return errorResponse(res, "Email already exists", 400);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser({ name, email, password: hashedPassword, role });

    const token = generateToken(user);

    const responseData = {
        name: user.name,
        email: user.email,
        token,
    };

    return successResponse(res, "User registered successfully", responseData);
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

     const user = await findUserByEmail(email);
    if (!user) return errorResponse(res, "User does not exist!", 404);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return errorResponse(res, "Invalid password!", 401);

    const token = generateToken(user);

    const responseData = {
        name: user.name,
        email: user.email,
        token,
        role: user.role,
    };

    return successResponse(res, "Login successful", responseData);
});

module.exports = { registerUser, login };
