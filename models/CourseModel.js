const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  students: [{ type: String }],
  teachers: [{ type: String }],
});

module.exports = mongoose.model("Course", courseSchema);
