const mongoose = require("mongoose")

const dbconnection = async () => {
    try {
        // Vercel pe MONGO_URL (MongoDB Atlas) use hoga, computer pe local MongoDB
        const url = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/attendancedb"
        await mongoose.connect(url)
        console.log("db connected: " + mongoose.connection.host)
    } catch (error) {
        console.log("db connection error: " + error)
    }
}

module.exports = dbconnection
