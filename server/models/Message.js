const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  room:    { type: String, required: true },
  content: { type: String, required: true },
  author:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);
