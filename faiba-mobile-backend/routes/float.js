// routes/float.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const floatController = require('../controllers/floatController');

router.get('/', authMiddleware, floatController.getFloatBalance);
router.post('/add', authMiddleware, floatController.addFloat);

module.exports = router;