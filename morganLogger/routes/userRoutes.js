const express = require('express');
const logger = require('../logger');

const router = express.Router();

router.get('/', (req, res) => {
  logger.info('Fetching all users');
  res.json([{ id: 1, name: 'Janak Shrestha' }]);
});

router.get('/:id', (req, res, next) => {
  const userId = req.params.id;

  if (userId === '0') {
    const error = new Error('Invalid user ID');
    logger.warn(error.message);
    return next(error);
  }

  logger.info(`Fetching user with ID: ${userId}`);
  res.json({ id: userId, name: 'Jane Doe' });
});

module.exports = router;