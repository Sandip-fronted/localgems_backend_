const router = require('express').Router();
const { createOrder, verifyPayment } = require('../controllers/PaymentController');

router.post('/create-order', createOrder);
router.post('/verify-payment', verifyPayment);

module.exports = router;