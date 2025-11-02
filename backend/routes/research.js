const express = require('express');
const router = express.Router();
const Research = require('../models/Research');

// Get all research projects
router.get('/', async (req, res) => {
  try {
    const research = await Research.find().sort({ status: 1, createdAt: -1 });
    res.json(research);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get research by ID
router.get('/:id', async (req, res) => {
  try {
    const research = await Research.findById(req.params.id);
    if (!research) {
      return res.status(404).json({ message: 'Research project not found' });
    }
    res.json(research);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create research project
router.post('/', async (req, res) => {
  try {
    const research = new Research(req.body);
    await research.save();
    res.status(201).json(research);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update research project
router.put('/:id', async (req, res) => {
  try {
    const research = await Research.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!research) {
      return res.status(404).json({ message: 'Research project not found' });
    }
    res.json(research);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete research project
router.delete('/:id', async (req, res) => {
  try {
    const research = await Research.findByIdAndDelete(req.params.id);
    if (!research) {
      return res.status(404).json({ message: 'Research project not found' });
    }
    res.json({ message: 'Research project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

