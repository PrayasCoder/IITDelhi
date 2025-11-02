const mongoose = require('mongoose');

const teachingSchema = new mongoose.Schema({
  courseCode: {
    type: String,
    required: true
  },
  courseName: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ['Undergraduate', 'Postgraduate', 'PhD'],
    required: true
  },
  semester: {
    type: String
  },
  description: {
    type: String
  },
  syllabus: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Teaching', teachingSchema);

