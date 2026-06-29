const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  content:  { type: String, required: true },
  category: { type: String, enum: ['Anime', 'Manga'], required: true },
  genre:    { type: String },
  imageUrl: { type: String },
  author:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  likes:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
