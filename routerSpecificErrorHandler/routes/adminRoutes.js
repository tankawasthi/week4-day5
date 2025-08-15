const express = require('express');
const router = express.Router();
const adminErrorHandler = require('../middleware/adminErrorHandler');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

router.get('/dashboard', adminErrorHandler, (req, res ,next) => {
    res.send('Admin Dashboard');
});

router.get('/settings', async (req, res, next) => {
    try {
        throw new Error('Simulated error in settings');
    } catch (err) {
        next(err);
    }
});

router.use(adminErrorHandler);

module.exports = router;