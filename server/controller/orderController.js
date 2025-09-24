const Order = require("../schema/Order");
const Product = require("../schema/Product");
const {errorResponse, successResponse} = require("../utils/response");

// 👉 Place Order (Customer)
const placeOrder = async (req, res) => {
    try {
        const {products} = req.body; // [{product, quantity}]
        const userId = req.body.user;

        let totalAmount = 0;
        const orderItems = [];

        for (const item of products) {
            const product = await Product.findById(item.productId);

            if (!product || product.stock < item.quantity) {
                return errorResponse(res, `Product unavailable or insufficient stock: ${item.product}`, 400);
            }
            product.stock -= item.quantity;
            await product.save();

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
            });

            totalAmount += product.price * item.quantity;
        }

        const order = await Order.create({
            user: userId,
            products: orderItems,
            totalAmount,
        });

        return successResponse(res, "Order placed successfully", order);
    } catch (err) {
        return errorResponse(res, err || "Failed to place order", 500);
    }
};

// 👉 Get All Orders (Admin)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user", "name email").populate("products.product", "name price");
        return successResponse(res, "All orders fetched", orders);
    } catch (err) {
        return errorResponse(res, "Failed to fetch orders", 500);
    }
};

// 👉 Update Order Status (Admin)
const updateOrderStatus = async (req, res) => {
    try {
        const {orderId} = req.params;
        const {status} = req.body;

        const validStatuses = ["pending", "shipped", "delivered"];
        if (!validStatuses.includes(status)) {
            return errorResponse(res, "Invalid status provided", 400);
        }

        const order = await Order.findByIdAndUpdate(orderId, {status}, {new: true});

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        return successResponse(res, "Order status updated", order);
    } catch (err) {
        return errorResponse(res, "Failed to update status", 500);
    }
};

// 👉 Get Order by ID (Admin or the user who placed it)
const getOrderById = async (req, res) => {
    try {
        const {orderId} = req.params;

        const order = await Order.findById(orderId)
        .populate("user", "name email")
        .populate("products.product", "name price");

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        // Only admin or the user who placed the order can access it
        if (req.user.role !== "admin" && order.user._id.toString() !== req.user._id.toString()) {
            return errorResponse(res, "You are not authorized to view this order", 403);
        }

        return successResponse(res, "Order fetched successfully", order);
    } catch (err) {
        return errorResponse(res, "Failed to fetch order", 500);
    }
};

module.exports = {placeOrder, getAllOrders, updateOrderStatus, getOrderById};
