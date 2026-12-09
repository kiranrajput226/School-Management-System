
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

console.log("Student DB State:", Student.db.readyState);

// Add Student
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student Added Successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Students
router.get("/", authMiddleware, async (req, res) => {
    try {
        console.log("Student connection:", Student.db.name);
        console.log("Student state:", Student.db.readyState);

        const students = await Student.find();

        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Student
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.json({
            message: "Student Updated Successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
