const express = require('express');
const Experience = require('../models/Experience');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @desc    Get all experiences with filtering and pagination
// @route   GET /api/experiences
// @access  Public
const getExperiences = async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    // Build filter object
    const filter = {};
    
    if (req.query.company) {
      filter.company = { $regex: req.query.company, $options: 'i' };
    }
    
    if (req.query.role) {
      filter.role = { $regex: req.query.role, $options: 'i' };
    }
    
    if (req.query.year) {
      filter.year = parseInt(req.query.year);
    }
    
    if (req.query.difficulty) {
      filter.difficulty = req.query.difficulty;
    }
    
    if (req.query.type) {
      filter.type = req.query.type;
    }

    // Search functionality
    if (req.query.search) {
      filter.$or = [
        { company: { $regex: req.query.search, $options: 'i' } },
        { role: { $regex: req.query.search, $options: 'i' } },
        { overallTips: { $regex: req.query.search, $options: 'i' } },
        { tags: { $in: [new RegExp(req.query.search, 'i')] } }
      ];
    }

    const count = await Experience.countDocuments(filter);
    const experiences = await Experience.find(filter)
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      experiences,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single experience
// @route   GET /api/experiences/:id
// @access  Public
const getExperienceById = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id)
      .populate('user', 'name');

    if (experience) {
      res.json(experience);
    } else {
      res.status(404).json({ message: 'Experience not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new experience
// @route   POST /api/experiences
// @access  Private
const createExperience = async (req, res) => {
  try {
    const {
      name,
      company,
      role,
      year,
      type,
      difficulty,
      rounds,
      overallTips,
      tags
    } = req.body;

    const experience = await Experience.create({
      user: req.user._id,
      name: name || 'Anonymous',
      company,
      role,
      year,
      type,
      difficulty,
      rounds,
      overallTips,
      tags: tags || []
    });

    const populatedExperience = await Experience.findById(experience._id)
      .populate('user', 'name');

    res.status(201).json(populatedExperience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update experience
// @route   PUT /api/experiences/:id
// @access  Private
const updateExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    // Make sure user owns the experience
    if (experience.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedExperience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name');

    res.json(updatedExperience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete experience
// @route   DELETE /api/experiences/:id
// @access  Private
const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    // Make sure user owns the experience
    if (experience.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await experience.deleteOne();

    res.json({ message: 'Experience removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Like/Unlike experience
// @route   PUT /api/experiences/:id/like
// @access  Private
const likeExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    // For now, just increment likes
    // In a real app, you might want to track who liked what
    experience.likes += 1;
    await experience.save();

    res.json({ likes: experience.likes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

router.route('/')
  .get(getExperiences)
  .post(protect, createExperience);

router.route('/:id')
  .get(getExperienceById)
  .put(protect, updateExperience)
  .delete(protect, deleteExperience);

router.put('/:id/like', protect, likeExperience);

module.exports = router;
