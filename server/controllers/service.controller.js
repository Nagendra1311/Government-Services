

const serviceModel = require("../models/service.model.js");


const addService = async (req, res) => {

    try {
        const existService = await serviceModel.findOne({ code: req.body.code })

        if (existService) {
            return res.status(409).json({
                message: "category already exists"
            })

        }
        const newService = new serviceModel(req.body)
        await newService.save();
        return res.status(201).json({
            message: "category created successfully"
        })


    } catch (error) {
        res.status(409).json({ message: error.message })

    }
}

const allService = async (req, res) => {
    const allServices = await serviceModel.find({})
    res.status(200).json(allServices)
}


const editService = async (req, res) => {


    try {
        await serviceModel.updateOne({ _id: req.params.id }, req.body)
        res.status(201).json({ message: 'Updata Successfully' })


    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}

const destroyService = async (req, res) => {

    try {
        const node = await serviceModel.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Service Delete Successfully" })
    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}
module.exports = {
    addService,
    allService,
    editService,
    destroyService
}