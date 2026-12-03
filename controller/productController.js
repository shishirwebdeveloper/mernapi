const Product = require("../models/productModel");

// Create a product.
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        return res.status(201).json({
            message: "Product created",
            product
        });
    } catch (error) {
        return res.status(400).json({
            message: "Could not create product",
            error: error.message
        });
    }
};

// Get products with page and limit-based pagination.
const getProducts = async (req, res) => {
    try {
       // const page = Math.max(parseInt(req.query.page, 3) || 1, 1);
        const page = Number(req.query.page) || 1;
       // const limit = Math.min(Math.max(parseInt(req.query.limit, 3) || 3, 1), 100);
       const limit = Number(req.query.limit) || 3;
        const skip = (page - 1) * limit;

        const filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }
        if (req.query.search) {
            filter.name = { $regex: req.query.search, $options: "i" };
        }

        const [products, total] = await Promise.all([
            Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
            Product.countDocuments(filter)
        ]);

        const totalPages = Math.ceil(total / limit);

        return res.status(200).json({
            message: "Product list",
            products,
            pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Could not retrieve products",
            error: error.message
        });
    }
};

// Get one product by id.
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({ message: "Product found", product });
    } catch (error) {
        return res.status(400).json({
            message: "Could not retrieve product",
            error: error.message
        });
    }
};

// Update a product by id.
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product updated",
            product
        });
    } catch (error) {
        return res.status(400).json({
            message: "Could not update product",
            error: error.message
        });
    }
};

// Delete a product by id.
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product deleted",
            product
        });
    } catch (error) {
        return res.status(400).json({
            message: "Could not delete product",
            error: error.message
        });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
