const express = require('express');
const { createOrder } = require('../controller/orderController');

const router = express.Router();
// create order
router.post('/', createOrder);

module.exports = router;