const Course = require("../models/CourseModel");

exports.addCourse = async (req, res) => {
  try {
    const { name, description, students, teachers } = req.body;

    if (!name || !description)
      return res.status(400).json({ message: "Name and description required" });

    const newCourse = new Course({
      name,
      description,
      students: students || [],
      teachers: teachers || [],
    });

    await newCourse.save();
    res.status(201).json({ message: "Course added successfully", course: newCourse });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
