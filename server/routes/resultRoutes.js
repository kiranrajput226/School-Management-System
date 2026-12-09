
const express = require("express");
const router = express.Router();

const Result = require("../models/Result");
const authMiddleware = require("../middleware/authMiddleware");

// Add Result
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const result = new Result(req.body);
        await result.save();

        res.status(201).json({
            message: "Result Added Successfully",
            result
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Results
router.get("/", authMiddleware, async (req, res) => {
    try {
        const results = await Result.find();

        res.status(200).json({
            message: "Results Fetched Successfully",
            results
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Result
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const result = await Result.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                message: "Result Not Found"
            });
        }

        res.status(200).json({
            message: "Result Updated Successfully",
            result
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Result
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const result = await Result.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                message: "Result Not Found"
            });
        }

        res.status(200).json({
            message: "Result Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
