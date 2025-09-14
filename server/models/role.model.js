const mongoose = require("mongoose");

const roleSchema = mongoose.Schema({
    role: String
})
const roleModel = mongoose.model('role', roleSchema)

module.exports = roleModel