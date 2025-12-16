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

exports.editStudentById = async (req, res) => {
  try {
    const student = await studentService.updateStudentById(
      req.params.id,
      req.body
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteStudentById = async (req, res) => {
    try {
        const student = await studentService.deleteStudentById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}