const student = require("../model/studentSchema")
const attendance = require("../model/attendanceSchema")

// GET /api/student/:classId  -> ek class ke saare students
const getStudents = async (req, res) => {
    try {
        const { classId } = req.params
        const result = await student.find({ classId: classId })

        res.status(200).json({
            message: "students fetched",
            status: 200,
            result: result
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

// POST /api/student  -> naya student add karo
const addStudent = async (req, res) => {
    try {
        const { name, rollNumber, classId } = req.body

        if (!name || !rollNumber || !classId) {
            return res.status(400).json({ message: "Please fill all fields", status: 400 })
        }

        // same class me same roll number nahi hona chahiye
        const exists = await student.findOne({ rollNumber: rollNumber, classId: classId })
        if (exists) {
            return res.status(400).json({ message: "Roll number already exists in this class", status: 400 })
        }

        const newStudent = new student({ name, rollNumber, classId })
        const result = await newStudent.save()

        res.status(200).json({
            message: "Student added successfully!",
            status: 200,
            result: result
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

// PUT /api/student/:id  -> student edit karo
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params
        const { name, rollNumber, classId } = req.body

        if (!name || !rollNumber) {
            return res.status(400).json({ message: "Please fill all fields", status: 400 })
        }

        const exists = await student.findOne({ _id: { $ne: id }, rollNumber: rollNumber, classId: classId })
        if (exists) {
            return res.status(400).json({ message: "Roll number already exists in this class", status: 400 })
        }

        const result = await student.findByIdAndUpdate(id, { name, rollNumber }, { new: true })

        res.status(200).json({
            message: "Student updated successfully!",
            status: 200,
            result: result
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

// DELETE /api/student/:id  -> student delete (attendance se bhi hatao)
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params

        await attendance.updateMany({}, { $pull: { records: { studentId: id } } })
        const result = await student.findByIdAndDelete(id)

        res.status(200).json({
            message: "Student deleted successfully!",
            status: 200,
            result: result
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

module.exports = { getStudents, addStudent, updateStudent, deleteStudent }
