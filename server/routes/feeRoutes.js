const express = require("express");
const router = express.Router();

const Fee = require("../models/Fee");
const authMiddleware = require("../middleware/authMiddleware");

// Add Fee
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const fee = new Fee(req.body);
        await fee.save();

        res.status(201).json({
            message: "Fee Added Successfully",
            fee
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Fees
router.get("/", authMiddleware, async (req, res) => {
    try {
        const fees = await Fee.find();

        res.json({
            message: "Fees Fetched Successfully",
            fees
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Fee
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const fee = await Fee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!fee) {
            return res.status(404).json({
                message: "Fee Not Found"
            });
        }

        res.json({
            message: "Fee Updated Successfully",
            fee
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Fee
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const fee = await Fee.findByIdAndDelete(req.params.id);

        if (!fee) {
            return res.status(404).json({
                message: "Fee Not Found"
            });
        }

        res.json({
            message: "Fee Deleted Successfully",
            fee
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;