const mongoose = require('mongoose');

const researchSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Ongoing', 'Completed', 'Future'],
    default: 'Ongoing'
  },
  funding: {
    type: String
  },
  duration: {
    type: String
  },
  collaborators: [{
    type: String
  }],
  keywords: [{
    type: String
  }],
  image: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Research', researchSchema);

