const Order = require('../models/orderModel');

const createOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);

        return res.status(201).json({
            message: "Order created",
            order
        });
    } catch (error) {
        return res.status(400).json({
            message: "Could not create order",
            error: error.message
        });
    }
};

module.exports = {
    createOrder
};