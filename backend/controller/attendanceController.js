const attendance = require("../model/attendanceSchema")

// GET /api/attendance/:classId  -> ek class ki poori attendance history
const getAttendance = async (req, res) => {
    try {
        const { classId } = req.params
        const result = await attendance
            .find({ classId: classId })
            .populate("records.studentId")
            .sort({ date: -1 })

        res.status(200).json({
            message: "attendance fetched",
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

// POST /api/attendance  -> attendance mark karo
const markAttendance = async (req, res) => {
    try {
        const { date, classId, records } = req.body

        if (!date) {
            return res.status(400).json({ message: "Please select a date", status: 400 })
        }
        if (!classId) {
            return res.status(400).json({ message: "Please select a class first", status: 400 })
        }

        // ek date pe ek class ki attendance ek hi baar
        const exists = await attendance.findOne({ date: date, classId: classId })
        if (exists) {
            return res.status(400).json({ message: "Attendance already marked for this date and class", status: 400 })
        }

        const newAttendance = new attendance({ date, classId, records })
        const result = await newAttendance.save()

        res.status(200).json({
            message: "Attendance marked successfully!",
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

// PUT /api/attendance/:id  -> date ya records edit karo
const updateAttendance = async (req, res) => {
    try {
        const { id } = req.params
        const { date, records } = req.body

        const old = await attendance.findById(id)
        if (!old) {
            return res.status(404).json({ message: "Attendance record not found", status: 404 })
        }

        if (date) {
            const exists = await attendance.findOne({ _id: { $ne: id }, date: date, classId: old.classId })
            if (exists) {
                return res.status(400).json({ message: "Attendance already exists for this date and class", status: 400 })
            }
            old.date = date
        }

        if (records) {
            old.records = records
        }

        const result = await old.save()

        res.status(200).json({
            message: "Attendance updated successfully!",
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

// DELETE /api/attendance/:id  -> attendance record delete
const deleteAttendance = async (req, res) => {
    try {
        const { id } = req.params
        const result = await attendance.findByIdAndDelete(id)

        res.status(200).json({
            message: "Attendance record deleted successfully!",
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

// GET /api/attendance/student/:studentId  -> ek student ki attendance + present/absent/%
const getStudentAttendance = async (req, res) => {
    try {
        const { studentId } = req.params

        const allRecords = await attendance.find({ "records.studentId": studentId }).sort({ date: 1 })

        const list = []
        let present = 0
        let absent = 0

        for (const item of allRecords) {
            const record = item.records.find((r) => r.studentId.toString() === studentId)
            list.push({ date: item.date, status: record.status })

            if (record.status === "present") present++
            else absent++
        }

        const total = list.length
        const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0

        res.status(200).json({
            message: "student attendance fetched",
            status: 200,
            result: {
                attendance: list,
                present: present,
                absent: absent,
                total: total,
                percentage: percentage
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

module.exports = { getAttendance, markAttendance, updateAttendance, deleteAttendance, getStudentAttendance }
