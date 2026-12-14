
const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");
const authMiddleware = require("../middleware/authMiddleware");

// Add Attendance
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const attendance = new Attendance(req.body);
        await attendance.save();

        res.status(201).json({
            message: "Attendance Added Successfully",
            attendance
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Attendance (including deleted records)
router.get("/", authMiddleware, async (req, res) => {
    try {
        const attendance = await Attendance.find();

        res.json({
            message: "Attendance Fetched Successfully",
            attendance
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Attendance
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const attendance = await Attendance.findOneAndUpdate(
            {
                _id: req.params.id,
                isDeleted: false
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance Not Found"
            });
        }

        res.json({
            message: "Attendance Updated Successfully",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Soft Delete Attendance
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const attendance = await Attendance.findOneAndUpdate(
            {
                _id: req.params.id,
                isDeleted: false
            },
            {
                isDeleted: true
            },
            {
                new: true
            }
        );

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance Not Found"
            });
        }

        res.json({
            message: "Attendance Deleted Successfully",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
