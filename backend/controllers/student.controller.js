const mongoose = require('mongoose');
const Student = require('../models/Student');

// @desc    Register a new student
// @route   POST /api/students
const createStudent = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, department, year } = req.body;

    const normalizedRoll =
      typeof rollNumber === 'string' ? rollNumber.trim().toUpperCase() : '';
    const normalizedEmail =
      typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (normalizedRoll && normalizedEmail) {
      const existing = await Student.findOne({
        $or: [{ rollNumber: normalizedRoll }, { email: normalizedEmail }],
      });

      if (existing) {
        const duplicateField =
          existing.rollNumber === normalizedRoll ? 'roll number' : 'email';
        return res.status(409).json({
          success: false,
          message: `A student with this ${duplicateField} is already registered.`,
        });
      }
    }

    const student = await Student.create({
      studentName,
      rollNumber: normalizedRoll || rollNumber,
      email: normalizedEmail || email,
      department,
      year,
    });

    return res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: student,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all registered students
// @route   GET /api/students
const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get a single student by ID
// @route   GET /api/students/:id
const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.',
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update student details
// @route   PUT /api/students/:id
const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.',
      });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'department',
      'year',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (typeof updates.rollNumber === 'string') {
      updates.rollNumber = updates.rollNumber.trim().toUpperCase();
    }
    if (typeof updates.email === 'string') {
      updates.email = updates.email.trim().toLowerCase();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one valid field to update.',
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student updated successfully.',
      data: updatedStudent,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.',
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student deleted successfully.',
      data: deletedStudent,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
