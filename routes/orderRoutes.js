const express = require('express');
const {
    addOrderItems,
    getOrderById,
    getMyOrders,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, addOrderItems);
router.get('/', protect, getAllOrders); // New admin route
router.get('/myorders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, updateOrderStatus); // New admin route

module.exports = router;
