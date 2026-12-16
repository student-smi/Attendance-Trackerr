const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({
    name: String,
    rollNumber: String,
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" }
})

module.exports = mongoose.model("Student", studentSchema)
