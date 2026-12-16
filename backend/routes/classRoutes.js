const express = require("express")
const { getClasses, addClass, updateClass, deleteClass } = require("../controller/classController")
const route = express.Router()

route.get("/", getClasses)
route.post("/", addClass)
route.put("/:id", updateClass)
route.delete("/:id", deleteClass)

module.exports = route
