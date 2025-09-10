const express = require('express');
const { auth, permit } = require('../middleware/auth');
const Student = require('../models/Student');
const User = require('../models/User');
const bcrypt = require('bcrypt');

const router = express.Router();

// Get all students (with pagination query ?page=1&limit=10)
router.get('/students', auth, permit('admin'), async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page||'1'));
    const limit = Math.min(100, parseInt(req.query.limit||'10'));
    const skip = (page-1)*limit;
    const total = await Student.countDocuments();
    const students = await Student.find().sort({createdAt:-1}).skip(skip).limit(limit);
    res.json({ students, page, limit, total });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create student + user
router.post('/students', auth, permit('admin'), async (req, res) => {
  try {
    const { name, email, course, password } = req.body;
    if (!name || !email || !course || !password) return res.status(400).json({ message: 'Missing' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email exists' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, role: 'student' });
    const student = await Student.create({ user: user._id, name, email, course });
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Edit student
router.put('/students/:id', auth, permit('admin'), async (req, res) => {
  try {
    const { name, email, course } = req.body;
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    student.name = name ?? student.name;
    student.email = email ?? student.email;
    student.course = course ?? student.course;
    await student.save();
    // sync user email
    if (email) await User.findByIdAndUpdate(student.user, { email });
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Delete student (+ user)
router.delete('/students/:id', auth, permit('admin'), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    await User.findByIdAndDelete(student.user);
    await student.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
