const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
} = require('../controllers/productController');

// For now, we'll keep it simple. Admin auth can be added later if needed.
router.route('/')
    .get(getAllProducts)

router.route('/:id')
    .get(getProductById);

module.exports = router;
