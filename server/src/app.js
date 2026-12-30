const path = require('path');
const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json({ limit: '1mb' }));

// Serve uploaded listing images statically.
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'Rental and PG Finder API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
