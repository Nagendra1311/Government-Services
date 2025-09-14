const { userModel } = require('../models/user.model')
const jwt = require('jsonwebtoken')


const loginUser = async (req, res) => {
    const { email, password, status } = req.body;

    const user = await userModel.findOne({ email: email })
    if (!user) {
        return res.status(500).json({
            message: "Invalid Email Or Password"
        })
    }

    if (user.password === password && user.status === status) {
        const token = await jwt.sign({ id: user._id }, "secret", { expiresIn: 60 * 60 });
        return res.status(200).json({
            message: "User Login Successfully",
            token: token,
            user
        })

    } else {
        return res.status(500).json({
            message: "Invalid Email or Password Or Status"
        })
    }

}


const addUser = async (req, res) => {
    const { status, name, email, password, contact, address } = req.body;
    const user = await userModel.findOne({ email: email })

    if (user) {
        return res.status(409).json({
            message: "This Email is already Exist"
        })
    }

    const newUser = new userModel({
        name: name,
        email: email,
        password: password,
        contact: contact,
        status: status,
        image: req.file.path.replace("public", ""),
        status: status,
        address: address,
    })


    try {
        await newUser.save();
        res.status(201).json({
            message: "add user successfully",
            user: newUser
        })
    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}

//get allUser
const allUser = async (req, res) => {

    try {
        const users = await userModel.find({})
        res.status(200).json(users)
    } catch (error) {
        console.log('not working Properly');

    }
}

// edit user 
const editUser = async (req, res) => {
    const { status, name, email, password, contact, address } = req.body;


    try {
        const check = await userModel.findOne({ _id: req.params.id })
        if (!check) {
            return res.status(409).json({
                message: "doesn't exit"
            })
        }
        if (req.file) {
            const user = await userModel.updateOne({ _id: req.params.id }, {
                name: name,
                email: email,
                password: password,
                contact: contact,
                status: status,
                image: req.file.path.replace("public", ""),
                status: status,
                address: address,
            })
        } else {
            const user = await userModel.updateOne({ _id: req.params.id }, {
                name: name,
                email: email,
                password: password,
                contact: contact,
                status: status,
                status: status,
                address: address,
            })

        }

        return res.status(201).json({
            message: "Update Successfully",
            // user: user
        })

    } catch (error) {
        res.status(409).json({ message: error.message })
    }
}

// delete User
const destroyUser = async (req, res) => {
    const id = req.params.id;

    try {
        const node = await userModel.deleteOne({ _id: id })
        res.status(200).json(node)
    } catch (error) {

    }

}

module.exports = {
    loginUser,
    addUser,
    allUser,
    editUser,
    destroyUser
}