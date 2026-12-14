
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Student Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

// Teacher Routes
const teacherRoutes = require("./routes/teacherRoutes");
app.use("/api/teachers", teacherRoutes);

// Subject Routes
const subjectRoutes = require("./routes/subjectRoutes");
app.use("/api/subjects", subjectRoutes);

// Attendance Routes
const attendanceRoutes = require("./routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

// Class Routes
const classRoutes = require("./routes/classRoutes");
app.use("/api/classes", classRoutes);

// Marks Routes
const marksRoutes = require("./routes/marksRoutes");
app.use("/api/marks", marksRoutes);

// Result Routes
const resultRoutes = require("./routes/resultRoutes");
app.use("/api/results", resultRoutes);

//authRoutes 
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Dashboard Routes
const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

// Fees Routes
const feeRoutes = require("./routes/feeRoutes");
app.use("/api/fees", feeRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("School Management API is Running");
});

const PORT = 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
        console.log("Database:", mongoose.connection.name);
        console.log("Connection State:", mongoose.connection.readyState);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
    }
}

startServer();
