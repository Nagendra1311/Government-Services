const express = require('express')

const { addUser, allUser, destroyUser, editUser, loginUser } = require('../controllers/user.controler.js')
const { addRole, allRole, destroyRole } = require('../controllers/role.controller.js')
const { addService, allService, destroyService, editService } = require('../controllers/service.controller.js')
const { upload } = require('../middleware/uploadfiles.js')
const { addMobile, allMobile, destroyMobile } = require('../controllers/mobile.controller.js')


const router = express.Router()

// login User

router.post('/login', loginUser)

// addUser
router.post('/register', upload.single("image"), addUser)

// get allUser
router.get('/allUser', allUser);

// edit User
router.put('/edit/:id', upload.single('image'), editUser)

//delete User
router.delete('/delete/:id', destroyUser)




// add Role
router.post('/role', addRole)

// get all Roles
router.get('/allrole', allRole)

//delete roles
router.delete('/:id', destroyRole)




// add service
router.post('/service', addService)

// get all Services
router.get('/allservice', allService)

// edit User
router.put('/editservice/:id', editService)

//delete Services
router.delete('/destroy/:id', destroyService)



//add mobile
router.post('/addMobile', addMobile)

// get all mobile
router.get('/allMobile', allMobile)

//delete mobile
router.delete('/deleteMobile/:id', destroyMobile)




module.exports = router
