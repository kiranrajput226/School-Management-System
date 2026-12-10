
const express = require("express");
const router = express.Router();

const Class = require("../models/class");
const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

// Add Class
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const newClass = new Class(req.body);
        await newClass.save();

        res.status(201).json({
            message: "Class Added Successfully",
            class: newClass
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Get All Classes
router.get("/", authMiddleware, async (req, res) => {
    try {
        const classes = await Class.find();

        const classesWithStudents = await Promise.all(
            classes.map(async (item) => {
                const studentsCount = await Student.countDocuments({
                    class: item.className
                });

                return {
                    ...item.toObject(),
                    studentsCount
                };
            })
        );

        res.json({
            message: "Classes Fetched Successfully",
            classes: classesWithStudents
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Class
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const updatedClass = await Class.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedClass) {
            return res.status(404).json({
                message: "Class Not Found"
            });
        }

        res.json({
            message: "Class Updated Successfully",
            class: updatedClass
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Class
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const deletedClass = await Class.findByIdAndDelete(
            req.params.id
        );

        if (!deletedClass) {
            return res.status(404).json({
                message: "Class Not Found"
            });
        }

        res.json({
            message: "Class Deleted Successfully",
            class: deletedClass
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
