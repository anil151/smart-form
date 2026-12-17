const jwt = require('jsonwebtoken');
const { Server } = require('socket.io');
const env = require('./env');

function createSocketServer(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: env.clientOrigins, credentials: true }
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.headers.authorization?.replace(/^Bearer\s+/i, '');
      if (!token) return next(new Error('Socket authentication required'));
      socket.user = jwt.verify(token, env.JWT_SECRET);
      return next();
    } catch (error) {
      return next(new Error('Invalid socket token'));
    }
  });

  io.on('connection', (socket) => {
    const userId = String(socket.user.id || socket.user._id);
    socket.join(`user:${userId}`);
    if (socket.user.role === 'admin') socket.join('admins');
  });

  return io;
}

module.exports = { createSocketServer };
