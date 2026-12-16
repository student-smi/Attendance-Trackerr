const express = require("express")
const dbconnection = require("./config/db")

const classRoutes = require("./routes/classRoutes")
const studentRoutes = require("./routes/studentRoutes")
const attendanceRoutes = require("./routes/attendanceRoutes")
const adminRoutes = require("./routes/adminRoutes")

let app = express()

// req.body me JSON data padhne ke liye
app.use(express.json())

// Routes
app.use("/api/class", classRoutes)
app.use("/api/student", studentRoutes)
app.use("/api/attendance", attendanceRoutes)
app.use("/api/admin", adminRoutes)

dbconnection()

// Apne computer pe server chalao. Vercel pe iski zarurat nahi, Vercel khud chalata hai.
if (!process.env.VERCEL) {
    app.listen(3000, () => {
        console.log("server is running on http://localhost:3000")
    })
}

// Vercel ke liye app export karo (api/index.js isko use karta hai)
module.exports = app
