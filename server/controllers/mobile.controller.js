const mobileModel = require("../models/mobile.model");



const addMobile = async (req, res) => {

    try {
        const existMobile = await mobileModel.findOne({ mobile: req.body.mobile })

        if (existMobile) {
            return res.status(500).json({ message: "This is already exist" })
        }
        const newMobile = new mobileModel(req.body)
        await newMobile.save();
        return res.status(201).json({ message: "add Successfully in database" })

    } catch (error) {
        res.status(409).json({ message: error.message })

    }
}

const allMobile = async (req, res) => {
    try {
        const allMobiles = await mobileModel.find({})
        res.status(200).json(allMobiles)

    } catch (error) {
        res.status(409).json({ message: error.message })

    }

}

const destroyMobile = async (req, res) => {

    const id = req.params.id
    console.log(id);

    try {
        const node = await mobileModel.deleteOne({ _id: id });
        res.status(200).json(node)
    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}

module.exports = {
    addMobile,
    allMobile,
    destroyMobile

}