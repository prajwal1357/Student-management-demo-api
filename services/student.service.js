const Student = require("../models/student.model");
const APIFeatures = require("../utils/apiFeatures");
const Course = require("../models/course.model"); 


exports.createStudent = async (data) => {
  return await Student.create(data);
};

exports.getStudents = async (query) => {
  const features = new APIFeatures(Student.find(), query)
    .filter()
    .search()
    .paginate();

  return await features.query.populate("profile courses");
};

exports.getStudentById = async (id) =>{
  return await Student.findById(id).populate("profile courses")
}

exports.editStudentById = async (id, data) =>{
  return await Student.findByIdAndUpdate(id, data)
}

exports.deleteStudentById = async (id) => {
  return await Student.findByIdAndDelete(id);
};
