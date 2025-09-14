const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    area: {
        type: String,
        required: true
    },
    budget: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true
    },
    component: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    district: {
        type: String,
        required: true
    },
    government: {
        type: String,
        required: true
    },
    shortDescription: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    village: {
        type: String,
        required: true
    },
    workingUnder: {
        type: String,
        required: true
    }

})

const serviceModel = mongoose.model('service', serviceSchema);
module.exports = serviceModel;