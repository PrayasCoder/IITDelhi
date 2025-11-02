const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  authors: {
    type: String,
    required: true
  },
  journal: {
    type: String
  },
  year: {
    type: Number,
    required: true
  },
  volume: {
    type: String
  },
  pages: {
    type: String
  },
  doi: {
    type: String
  },
  link: {
    type: String
  },
  type: {
    type: String,
    enum: ['Journal', 'Conference', 'Book', 'Book Chapter', 'Patent', 'Other'],
    default: 'Journal'
  },
  citation: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Publication', publicationSchema);

