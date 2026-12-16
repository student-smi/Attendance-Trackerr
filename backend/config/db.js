const mongoose = require("mongoose")

const dbconnection = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/attendancedb")
        console.log("db connected")
    } catch (error) {
        console.log("db connection error: " + error)
    }
}

module.exports = dbconnection
