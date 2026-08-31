const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const healthRoutes = require('./api/health.routes');
const authRoutes = require('./api/auth.routes');
const homeRoutes = require('./api/home.routes');
const deviceRoutes = require('./api/device.routes');
const consumptionRoutes = require('./api/consumption.routes');
const { notFound, errorHandler } = require('./shared/http');
const { getEnv } = require('./config/env');

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: getEnv().corsOrigin.split(',').map((origin) => origin.trim()) }));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => {
  res.json({ name: 'Hidro Smart API', version: 'v1', status: 'ok' });
});

app.use('/health', healthRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/homes', homeRoutes);
app.use('/api/v1/devices', deviceRoutes);
app.use('/api/v1/consumption', consumptionRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
