const express = require("express");
const router = express.Router();
const {addCategory, getAllCategory} = require("../controller/categoryController");
const {authenticatedUser, authorizeRoles} = require("../middleware/authUser");

router.post("/", authenticatedUser, authorizeRoles("admin"), addCategory);
router.get("/", authenticatedUser, getAllCategory);

module.exports = router;
