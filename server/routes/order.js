const express = require("express");
const router = express.Router();
const {placeOrder, getAllOrders, updateOrderStatus, getOrderById} = require("../controller/orderController");
const {authenticatedUser, authorizeRoles} = require("../middleware/authUser");

router.post("/place", authenticatedUser, authorizeRoles("customer"), placeOrder);

// Admin: View all orders
router.get("/", authenticatedUser, authorizeRoles("admin"), getAllOrders);

// Admin: Update order status
router.put("/:orderId/status", authenticatedUser, authorizeRoles("admin"), updateOrderStatus);

// Get order by order ID
router.get("/:orderId", authenticatedUser, getOrderById);

module.exports = router;
