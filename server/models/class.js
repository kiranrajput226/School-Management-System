const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
    className: {
        type: String,
        required: true
    },
    section: {
        type: String,
        required: true
    },
    classTeacher: {
        type: String,
        required: true
    },
    roomNumber: {
        type: String,
        required: true
    }
});

const Class = mongoose.model("Class", classSchema);

module.exports = Class;