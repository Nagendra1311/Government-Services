const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    contact: {
        type: String,

    },
    status: {
        type: String,
        required: true
    },
    address: {
        type: String
    },
    image: {
        type: String
    }
})

const userModel = mongoose.model('User', userSchema);
module.exports = {
    userModel
}