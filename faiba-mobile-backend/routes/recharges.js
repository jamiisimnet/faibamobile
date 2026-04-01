// routes/recharges.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const rechargeController = require('../controllers/rechargeController');

router.get('/', authMiddleware, rechargeController.getAllRecharges);
router.post('/', authMiddleware, rechargeController.createRecharge);

module.exports = router;