const express = require('express');
const { auth, permit } = require('../middleware/auth');
const Student = require('../models/Student');

const router = express.Router();

// Student views own profile
router.get('/me', auth, permit('student','admin'), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id }).populate('user','email role');
    if (!student) return res.status(404).json({ message: 'Profile not found' });
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Student updates own profile (name, email, course)
router.put('/me', auth, permit('student','admin'), async (req, res) => {
  try {
    const updates = (({name,email,course}) => ({name,email,course}))(req.body);
    const student = await Student.findOneAndUpdate({ user: req.user.id }, { $set: updates }, { new: true });
    if (!student) return res.status(404).json({ message: 'Profile not found' });
    // sync email to User
    if (updates.email) {
      const User = require('../models/User');
      await User.findByIdAndUpdate(req.user.id, { email: updates.email });
    }
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
