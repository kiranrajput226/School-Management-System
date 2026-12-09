const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    class: {
        type: String,
        required: true
    },
    examType: {
        type: String,
        required: true
    },
    totalMarks: {
        type: Number,
        required: true
    },
    obtainedMarks: {
        type: Number,
        required: true
    },
    percentage: {
        type: Number,
        required: true
    },
    grade: {
        type: String,
        required: true
    },
    resultStatus: {
        type: String,
        enum: ["Pass", "Fail"],
        required: true
    }
});

const Result = mongoose.model("Result", resultSchema);

module.exports = Result;