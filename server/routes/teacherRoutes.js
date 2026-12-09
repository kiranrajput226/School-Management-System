
const express = require("express");
const router = express.Router();

const Teacher = require("../models/Teacher");
const authMiddleware = require("../middleware/authMiddleware");

// Add Teacher
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const teacher = new Teacher(req.body);
        await teacher.save();

        res.status(201).json({
            message: "Teacher Added Successfully",
            teacher
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Teachers
router.get("/", authMiddleware, async (req, res) => {
    try {
        const teachers = await Teacher.find();

        res.json({
            message: "Teachers Fetched Successfully",
            teachers
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Teacher
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher Not Found"
            });
        }

        res.json({
            message: "Teacher Updated Successfully",
            teacher
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Teacher
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(
            req.params.id
        );

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher Not Found"
            });
        }

        res.json({
            message: "Teacher Deleted Successfully",
            teacher
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
