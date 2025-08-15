require('dotenv').config();
const express = require('express');
const adminRouter = require('./routes/adminRoutes');

const app = express();
app.use(express.json());

// Mount admin routes (with their own middlewares + error handler)
app.use('/admin', adminRouter);

// Fallback for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
