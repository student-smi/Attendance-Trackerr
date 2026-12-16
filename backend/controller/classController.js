const classModel = require("../model/classSchema")
const student = require("../model/studentSchema")
const attendance = require("../model/attendanceSchema")

// GET /api/class  -> saari classes (har class ke students ki ginti ke saath)
const getClasses = async (req, res) => {
    try {
        const classes = await classModel.find()

        const result = []
        for (const c of classes) {
            const studentCount = await student.countDocuments({ classId: c._id })
            result.push({ _id: c._id, name: c.name, description: c.description, studentCount: studentCount })
        }

        res.status(200).json({
            message: "classes fetched",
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

// POST /api/class  -> nayi class banao
const addClass = async (req, res) => {
    try {
        const { name, description } = req.body

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Please enter class name", status: 400 })
        }

        // same naam ki class pehle se hai kya? (capital/small letter ignore)
        const allClasses = await classModel.find()
        const exists = allClasses.find((c) => c.name.toLowerCase() === name.trim().toLowerCase())
        if (exists) {
            return res.status(400).json({ message: "Class name already exists", status: 400 })
        }

        const newClass = new classModel({ name: name.trim(), description: description })
        const result = await newClass.save()

        res.status(200).json({
            message: "Class created successfully!",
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

// PUT /api/class/:id  -> class edit karo
const updateClass = async (req, res) => {
    try {
        const { id } = req.params
        const { name, description } = req.body

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Class name cannot be empty", status: 400 })
        }

        // kisi dusri class ka yahi naam to nahi hai?
        const allClasses = await classModel.find()
        const exists = allClasses.find(
            (c) => c._id.toString() !== id && c.name.toLowerCase() === name.trim().toLowerCase()
        )
        if (exists) {
            return res.status(400).json({ message: "Class name already exists", status: 400 })
        }

        const result = await classModel.findByIdAndUpdate(
            id,
            { name: name.trim(), description: description },
            { new: true }
        )

        res.status(200).json({
            message: "Class updated successfully!",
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

// DELETE /api/class/:id  -> class delete (uske students aur attendance bhi)
const deleteClass = async (req, res) => {
    try {
        const { id } = req.params

        await student.deleteMany({ classId: id })
        await attendance.deleteMany({ classId: id })
        const result = await classModel.findByIdAndDelete(id)

        res.status(200).json({
            message: "Class deleted successfully!",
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

module.exports = { getClasses, addClass, updateClass, deleteClass }
