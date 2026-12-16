const mongoose = require("mongoose")

// Ek document = ek class ki ek date ki attendance
// records = [{ studentId: "...", status: "present" }, ...]
const attendanceSchema = new mongoose.Schema({
    date: String,
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    records: [
        {
            studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
            status: String
        }
    ]
})

module.exports = mongoose.model("Attendance", attendanceSchema)
