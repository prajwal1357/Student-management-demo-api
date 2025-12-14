const express = require('express');
const studentController = require('../controllers/student.controller');
const router = express.Router();

router.post('/students', studentController.createStudent);

// get all students
router.get('/getstu', studentController.getStudents);

// get a single student
router.get('/:id', studentController.getStudentById);

// update a student
// router.patch();

// delete a student
// router.delete();

module.exports = router;