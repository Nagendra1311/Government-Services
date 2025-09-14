const mongoose = require("mongoose");

const mobileSchema = mongoose.Schema({
    mobile: String
})
const mobileModel = mongoose.model('mobile', mobileSchema)

module.exports = mobileModel