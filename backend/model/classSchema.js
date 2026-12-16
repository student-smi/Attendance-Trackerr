const mongoose = require("mongoose")

const classSchema = new mongoose.Schema({
    name: String,
    description: String
})

module.exports = mongoose.model("Class", classSchema)
