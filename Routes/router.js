const express = require("express");
const { register, login } = require("../controllers/authController");
const { addCourse, getCourses } = require("../controllers/courseController");
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.post("/courses", verifyToken, isAdmin, addCourse);
router.get("/courses", getCourses);

module.exports = router;
