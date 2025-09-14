const roleModel = require('../models/role.model')


const addRole = async (req, res) => {
    const role = req.body;

    try {
        const existRole = await roleModel.findOne({ role: req.body.role })

        if (existRole) {
            return res.status(500).json({ message: "This is already exist" })
        }
        const newRole = new roleModel(role)
        await newRole.save();
        return res.status(201).json({ message: "add Successfully in database" })

    } catch (error) {
        res.status(409).json({ message: error.message })

    }
}

const allRole = async (req, res) => {
    try {
        const allRoles = await roleModel.find({})
        res.status(200).json(allRoles)

    } catch (error) {
        res.status(409).json({ message: error.message })

    }

}

const destroyRole = async (req, res) => {
    const data = req.body
    const id = req.params.id
    var obj_id = id;

    try {
        const node = await roleModel.deleteOne({ _id: obj_id });
        res.status(200).json(node)
    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}

module.exports = {
    addRole,
    allRole,
    destroyRole

}