const express = require('express');
const mongoose = require('mongoose');
const courses = require('./routes/courses');

const app = express();
app.use(express.json());
app.use('/courses', courses);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: err.message });
});

const port = process.env.PORT || 3000;
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CoursesDB';

mongoose.connect(uri).then(() => {
  app.listen(port, () => console.log('Server running on port ' + port));
});
