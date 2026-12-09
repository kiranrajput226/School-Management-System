
const express = require("express");
const router = express.Router();

const Subject = require("../models/Subject");
const authMiddleware = require("../middleware/authMiddleware");

// Add Subject
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const subject = new Subject(req.body);
        await subject.save();

        res.status(201).json({
            message: "Subject Added Successfully",
            subject
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Subjects
router.get("/", authMiddleware, async (req, res) => {
    try {
        const subjects = await Subject.find();

        res.json({
            message: "Subjects Fetched Successfully",
            subjects
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Subject
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const subject = await Subject.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!subject) {
            return res.status(404).json({
                message: "Subject Not Found"
            });
        }

        res.json({
            message: "Subject Updated Successfully",
            subject
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Subject
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);

        if (!subject) {
            return res.status(404).json({
                message: "Subject Not Found"
            });
        }

        res.json({
            message: "Subject Deleted Successfully",
            subject
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
