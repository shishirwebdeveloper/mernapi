const express = require('express');
const { addProduct,updateProduct } = require('../controller/productController');

const router = express.Router();
router.post('/addProduct',addProduct);
router.put("/updateProduct/:id",updateProduct);
module.exports = router;