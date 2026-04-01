// routes/commission.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const commissionController = require('../controllers/commissionController');

router.get('/', authMiddleware, commissionController.getCommission);

module.exports = router;