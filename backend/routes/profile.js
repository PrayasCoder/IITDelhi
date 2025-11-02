const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// Get profile
router.get('/', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      // Create default profile
      profile = new Profile({
        name: 'Dr. Professor Name',
        title: 'Associate Professor',
        department: 'Computer Science and Engineering',
        institution: 'Indian Institute of Technology Delhi',
        email: 'professor@iitd.ac.in',
        phone: '+91-11-2659-XXXX',
        office: 'Room XXX, Block XXX',
        bio: 'Dr. Professor Name is an Associate Professor in the Department of Computer Science and Engineering at IIT Delhi. His research interests include Machine Learning, Deep Learning, and Artificial Intelligence.',
        researchInterests: ['Machine Learning', 'Deep Learning', 'Artificial Intelligence', 'Data Science'],
        socialLinks: {
          googleScholar: 'https://scholar.google.com/',
          researchGate: 'https://www.researchgate.net/',
          linkedin: 'https://www.linkedin.com/',
          orcid: 'https://orcid.org/'
        }
      });
      await profile.save();
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update profile
router.put('/', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(req.body);
    } else {
      Object.assign(profile, req.body);
      profile.updatedAt = new Date();
    }
    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

