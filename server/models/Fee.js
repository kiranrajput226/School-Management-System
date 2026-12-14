const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    class: {
        type: String,
        required: true
    },
    totalFees: {
        type: Number,
        required: true
    },
    paidFees: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const Fee = mongoose.model("Fee", feeSchema);

module.exports = Fee;
