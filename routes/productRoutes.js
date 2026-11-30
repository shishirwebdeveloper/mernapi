const express = require("express");
const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controller/productController");

const router = express.Router();

// Create a product.
router.post("/", createProduct);

// List products with optional category/search filters and pagination.
router.get("/", getProducts);

// Get, update, or delete one product by id.
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;