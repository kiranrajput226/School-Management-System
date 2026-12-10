
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Teacher = require("../models/teacher");
const Class = require("../models/class");

// Dashboard Statistics
router.get("/stats", async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const totalTeachers = await Teacher.countDocuments();
        const totalClasses = await Class.countDocuments();

        res.status(200).json({
            totalStudents,
            totalTeachers,
            totalClasses
        });

    } catch (error) {
        res.status(500).json({
            message: "Dashboard Statistics Error",
            error: error.message
        });
    }
});

module.exports = router;
