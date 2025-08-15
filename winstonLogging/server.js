require('dotenv').config();
const express = require('express');
const logger = require('./logger');
const userRoutes = require('./routes/userRoutes');
const fs = require('fs');
const path = require('path');

const app = express();

if (!fs.existsSync(path.join(__dirname, 'logs'))) {
  fs.mkdirSync(path.join(__dirname, 'logs'));
}

app.use(express.json());
app.use('/users', userRoutes);



app.use((err, req, res, next) => {
    logger.error(err.stack||err.message);
    res.status(500).json({ error: 'Internal Server Error' });
});
app.get('/test-info', (req, res) => {
  logger.info('Test info log from /test-info route');
  res.send('Info log written');
});

app.get('/test-error', (req, res) => {
  logger.error('Test error log from /test-error route');
  res.status(500).send('Error log written');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
});