// services/userService.js

const User = require("../schema/User");


// Find user by email
const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

// Create a new user
const createUser = async (userData) => {
    return await User.create(userData);
};

module.exports = {
    findUserByEmail,
    createUser,
};
