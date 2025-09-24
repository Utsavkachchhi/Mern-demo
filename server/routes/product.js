const express = require("express");
const router = express.Router();
const {addProduct, updateProduct, deleteProduct, getProducts} = require("../controller/productController");

const {authenticatedUser, authorizeRoles} = require("../middleware/authUser");
const validateProduct = require("../middleware/schemaValidators.js/productValidators");
const handleValidationErrors = require("../middleware/handleValidation");

// 🔓 Public (Customer)
router.get("/", getProducts);

// 🔐 Admin-only
router.post("/",validateProduct,handleValidationErrors, authenticatedUser, authorizeRoles("admin"), addProduct);
router.put("/:id", authenticatedUser, authorizeRoles("admin"), updateProduct);
router.delete("/:id", authenticatedUser, authorizeRoles("admin"), deleteProduct);

module.exports = router;
