const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const connectDB = require("./config/Connection");
const routes = require("./routes");
require("dotenv").config();
const app = express();



// Middleware
app.use(bodyParser.json());
app.use(cors());

app.use("/api", routes);

// Global Error Handler
app.use((err, req, res, next) => {
	const statusCode = err.statusCode || 500;
	res.status(statusCode).json({
		success: false,
        statusCode,
		message: err.message || 'Internal Server Error',
		error: process.env.NODE_ENV === 'development' ? err : undefined
	});
});

connectDB().then(() => {
  // Start Server
app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
}).catch((err) => {
    console.error("Failed to connect to the database:", err);
    
});


