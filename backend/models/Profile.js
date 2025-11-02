const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  institution: {
    type: String,
    default: 'Indian Institute of Technology Delhi'
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String
  },
  office: {
    type: String
  },
  bio: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  researchInterests: [{
    type: String
  }],
  socialLinks: {
    googleScholar: String,
    researchGate: String,
    linkedin: String,
    orcid: String
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Profile', profileSchema);

