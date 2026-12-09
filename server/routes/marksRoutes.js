
const express = require("express");
const router = express.Router();

const Marks = require("../models/Marks");
const authMiddleware = require("../middleware/authMiddleware");

// Add Marks
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const marks = new Marks(req.body);
        await marks.save();

        res.status(201).json({
            message: "Marks Added Successfully",
            marks
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Marks
router.get("/", authMiddleware, async (req, res) => {
    try {
        const marks = await Marks.find();

        res.json({
            message: "Marks Fetched Successfully",
            marks
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Marks
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const marks = await Marks.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!marks) {
            return res.status(404).json({
                message: "Marks Not Found"
            });
        }

        res.json({
            message: "Marks Updated Successfully",
            marks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Marks
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const marks = await Marks.findByIdAndDelete(
            req.params.id
        );

        if (!marks) {
            return res.status(404).json({
                message: "Marks Not Found"
            });
        }

        res.json({
            message: "Marks Deleted Successfully",
            marks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
