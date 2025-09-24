const Category = require("../schema/Category");
const {errorResponse, successResponse} = require("../utils/response");

const addCategory = async (req, res) => {
    try {
        const {name} = req.body;
        if (!name) return errorResponse(res, "Category name is required");

        const exists = await Category.findOne({name});
        if (exists) return errorResponse(res, "Category already exists");

        const category = await Category.create({name});
        successResponse(res, "Category created successfully", category);
    } catch (error) {
        errorResponse(res, error.message || "Failed to create category", 500);
    }
};

const getAllCategory = async (req, res) => {
    try {
        const categories = await Category.find().sort({name: 1});
        successResponse(res, "Category list", categories);
    } catch (error) {
        errorResponse(res, error.message || "Failed to fetch categories", 500);
    }
};

module.exports = {addCategory, getAllCategory};
