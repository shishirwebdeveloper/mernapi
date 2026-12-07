const Product = require("../models/productModel");

const addProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const updateProduct = async(req, res)=> {
   try {
    const id = req.param.id;
    const product = await Product.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
    );
    res.status(200).json({
        message: "product updated successfully",
        product
    })
   }
   catch{
    res.status(500).json({
        message: error.message
    })
   }
} 
module.exports = { addProduct,updateProduct };