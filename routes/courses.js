const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/Course');

const router = express.Router();

router.get('/search', async (req, res) => {
  const name = req.query.name || '';
  const courses = await Course.find({ name: { $regex: name, $options: 'i' } });
  res.json(courses);
});

router.get('/', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

router.get('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }
  const course = await Course.findById(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json(course);
});

router.post('/', async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

router.put('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true
  });
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json(course);
});

router.delete('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json({ message: 'Course deleted' });
});

module.exports = router;
