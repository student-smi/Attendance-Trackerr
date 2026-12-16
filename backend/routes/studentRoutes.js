const express = require("express")
const { getStudents, addStudent, updateStudent, deleteStudent } = require("../controller/studentController")
const route = express.Router()

route.get("/:classId", getStudents)
route.post("/", addStudent)
route.put("/:id", updateStudent)
route.delete("/:id", deleteStudent)

module.exports = route
