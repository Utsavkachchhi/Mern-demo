const express = require("express");
const router = express.Router();

const userRoutes = require("./user");
const categoryRoutes = require("./category");
const productRoutes = require("./product");
const orderRoutes = require("./order");

router.use("/users", userRoutes);
router.use("/category", categoryRoutes);
router.use("/products", productRoutes);
router.use("/order", orderRoutes);

module.exports = router;
