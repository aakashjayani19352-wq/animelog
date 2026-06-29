const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username:           { type: String, required: true, unique: true, trim: true },
  email:              { type: String, required: true, unique: true },
  password:           { type: String, required: true },
  interest:           { type: String, enum: ['Anime', 'Manga', 'Both'], default: 'Both' },
  genres:             [{ type: String }],
  avatar:             { type: String, default: '' },
  favouriteCharacter: { type: String, default: '' },
  favouriteSeries:    { type: String, default: '' },
  bio:                { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
