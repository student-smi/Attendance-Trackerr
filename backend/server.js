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

app.listen(3000, () => {
    console.log("server is running on http://localhost:3000")
    dbconnection()
})
