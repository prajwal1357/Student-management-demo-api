const studentService = require('../services/student.service');

exports.createStudent = async (req, res) => {
    try {
        const student = await studentService.createStudent(req.body);
        res.status(201).json(student);
    } catch (err) {
        console.log("error in controller", err);
    }
};

exports.getStudents = async (req, res) => {
    const students = await studentService.getStudents( req.query);
    res.json(students);
};

exports.getStudentById = async(req, res)=>{
    const student= await studentService.getStudentById(req.params.id)
    res.json(student)
} 