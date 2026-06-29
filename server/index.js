const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const messageRoutes = require('./routes/messages');
const Message = require('./models/Message');
const User = require('./models/User');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/messages', messageRoutes);

// Track online users per room
const roomUsers = {};

io.on('connection', (socket) => {
  console.log('🔌 Socket connected:', socket.id);

  socket.on('join-room', async ({ room, token }) => {
    socket.join(room);

    let username = 'Anon';
    let avatar = '';
    try {
      if (token) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('username avatar');
        if (user) { username = user.username; avatar = user.avatar || ''; }
      }
    } catch {}

    socket.data.username = username;
    socket.data.avatar = avatar;
    socket.data.room = room;

    if (!roomUsers[room]) roomUsers[room] = new Set();
    roomUsers[room].add(socket.id);

    io.to(room).emit('user-count', roomUsers[room].size);
    socket.to(room).emit('user-joined', { username });
  });

  socket.on('send-message', async ({ room, content, token }) => {
    try {
      let authorId = null;
      let username = 'Anon';
      let avatar = '';

      if (token) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        authorId = decoded.id;
        const user = await User.findById(decoded.id).select('username avatar');
        if (user) { username = user.username; avatar = user.avatar || ''; }
      }

      const msg = await Message.create({
        room,
        content: content.slice(0, 500),
        author: authorId,
      });

      io.to(room).emit('receive-message', {
        _id: msg._id,
        content: msg.content,
        createdAt: msg.createdAt,
        author: { username, avatar },
      });
    } catch (err) {
      console.error('Message error:', err.message);
    }
  });

  socket.on('disconnect', () => {
    const { room, username } = socket.data;
    if (room && roomUsers[room]) {
      roomUsers[room].delete(socket.id);
      io.to(room).emit('user-count', roomUsers[room].size);
      socket.to(room).emit('user-left', { username });
    }
  });
});

server.listen(5000, () => console.log('🚀 Server running on port 5000'));
