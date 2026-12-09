const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    class: {
        type: String,
        required: true
    },
    subjectName: {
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
    examType: {
        type: String,
        required: true
    }
});

const Marks = mongoose.model("Marks", marksSchema);

module.exports = Marks;