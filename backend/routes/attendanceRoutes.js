const express = require("express")
const {
    getAttendance,
    markAttendance,
    updateAttendance,
    deleteAttendance,
    getStudentAttendance
} = require("../controller/attendanceController")
const route = express.Router()

route.get("/student/:studentId", getStudentAttendance)
route.get("/:classId", getAttendance)
route.post("/", markAttendance)
route.put("/:id", updateAttendance)
route.delete("/:id", deleteAttendance)

module.exports = route
