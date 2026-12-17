const http = require('http');
const express = require('express');
const mongoSanitize = require('express-mongo-sanitize');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const env = require('./config/env');
const { connectDatabase } = require('./config/db');
const { createSocketServer } = require('./config/socket');
const { apiRateLimit } = require('./middleware/rateLimit');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const { sendSuccess } = require('./utils/response');
const authRoutes = require('./routes/auth');

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(cors({ origin: env.clientOrigins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(mongoSanitize());
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  app.use(apiRateLimit);
  app.get('/api/health', (_req, res) => sendSuccess(res, { message: 'SmartAgro API is healthy', data: { service: 'backend', environment: env.NODE_ENV } }));
  app.use('/api/auth', authRoutes);
  app.use('/uploads', express.static(path.resolve(process.cwd(), 'backend', env.UPLOAD_DIR), { dotfiles: 'deny', index: false }));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

async function startServer() {
  const app = createApp();
  const httpServer = http.createServer(app);
  const io = createSocketServer(httpServer);
  app.set('io', io);
  await connectDatabase();
  httpServer.listen(env.PORT, () => console.log(`SmartAgro API listening on port ${env.PORT}`));
  return { app, httpServer, io };
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start SmartAgro API:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp, startServer };
