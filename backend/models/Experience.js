const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Round name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Round description is required'],
    trim: true
  },
  questions: [{
    type: String,
    trim: true
  }],
  tips: {
    type: String,
    trim: true
  }
});

const experienceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    trim: true,
    default: 'Anonymous'
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [2020, 'Year must be 2020 or later'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  type: {
    type: String,
    required: [true, 'Type is required'],
    enum: ['Interview', 'OA'],
    default: 'Interview'
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty is required'],
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  rounds: [roundSchema],
  overallTips: {
    type: String,
    required: [true, 'Overall tips are required'],
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  likes: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Add indexes for better query performance
experienceSchema.index({ company: 1, role: 1, year: 1 });
experienceSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Experience', experienceSchema);
