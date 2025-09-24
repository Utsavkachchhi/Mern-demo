const mongoose = require("mongoose");

const connectDB = async () => {
    try {
       await mongoose.connect(process.env.DB_CONNECTION);
        console.log(process.env.DB_CONNECTION)
        console.log("connection is successfully established");
    } catch (error) {
        console.error("Error while connecting to MongoDB:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
