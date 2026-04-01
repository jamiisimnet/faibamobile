// routes/customers.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const customerController = require('../controllers/customerController');

router.get('/', authMiddleware, customerController.getAllCustomers);
router.post('/', authMiddleware, customerController.createCustomer);
router.get('/:id', authMiddleware, customerController.getCustomerById);
router.put('/:id', authMiddleware, customerController.updateCustomer);
router.delete('/:id', authMiddleware, customerController.deleteCustomer);

module.exports = router;