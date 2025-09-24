const Product = require("../schema/Product");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const {successResponse, errorResponse} = require("../utils/response");

// ✅ Admin: Add Product
const addProduct = async (req, res) => {
    try {
        const {name, description, price, stock, category} = req.body;

        const product = await Product.create({name, description, price, stock, category});

        successResponse(res, "Product created successfully", product);
    } catch (error) {
        errorResponse(res, error.message || "Failed to create product", 500);
    }
};

// ✅ Admin: Update Product
const updateProduct = async (req, res) => {
    try {
        const {id} = req.params;
        const updates = req.body;

        const product = await Product.findByIdAndUpdate(id, updates, {new: true});

        if (!product) return errorResponse(res, "Product not found", 404);

        successResponse(res, "Product updated successfully", product);
    } catch (error) {
        errorResponse(res, error.message || "Failed to update product", 500);
    }
};

// ✅ Admin: Delete Product
const deleteProduct = async (req, res) => {
    try {
        const {id} = req.params;

        const product = await Product.findByIdAndDelete(id);
        if (!product) return errorResponse(res, "Product not found", 404);

        successResponse(res, "Product deleted successfully");
    } catch (error) {
        errorResponse(res, error.message || "Failed to delete product", 500);
    }
};

// ✅ Customer: View & Filter Products
const getProducts =  asyncHandler(async(req, res) => {
   
        const {minPrice, maxPrice, category} = req.query;

        if (!minPrice || !maxPrice || !category) {
            throw new AppError(400, "minPrice, maxPrice, and category are required in query params");
        }

        const filter = {
            price: {
                $gte: Number(minPrice),
                $lte: Number(maxPrice)
            },
            category: category
        };

        const products = await Product.find(filter);

        successResponse(res, "Product list fetched successfully", products);
    });

module.exports = {addProduct, updateProduct, deleteProduct, getProducts};
