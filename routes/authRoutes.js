const express = require('express');
const { register, login, forgotPassword, resetPassword, updateShippingAddress, getMe, updateProfile, updatePassword, phoneAuth } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/phone', phoneAuth);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:resetToken', resetPassword);

// Protected routes
router.put('/update-profile', protect, updateProfile);
router.put('/update-password', protect, updatePassword);
router.put('/update-address', protect, updateShippingAddress);
router.get('/me', protect, getMe);

module.exports = router;
