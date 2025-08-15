const express = require('express');
const router = express.Router();
const logger = require('../logger');

router.get('/', (req, res)=>{
    logger.info('fetching user data');
    res.json([{
        id: 1,
        name: 'Tank Awasthi',
        email: 'tankawasthi@gmail.com'
    }])
});

router.get('/:id', (req, res, next)=>{
    const userId = req.params.id;
    if(userId === '0'){
        logger.warn('User ID 0 is not valid');
        return next(new Error('Invalid User ID'));
    }
    logger.info(`fetching user data for ID: ${userId}`);
    res.json({
        id: userId,
        name: 'Tank Awasthi'
    });
});

module.exports = router;