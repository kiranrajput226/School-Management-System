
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

// Get All Attendance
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
        const attendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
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

// Delete Attendance
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndDelete(
            req.params.id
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
