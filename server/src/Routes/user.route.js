const express= require('express');
const userController= require("../controllers/user.controller")
const authmiddleware = require('../middlewares/auth.middleware')

const router = express.Router();


router.get('/info' ,authmiddleware.authUser,userController.getUserInfo)


module.exports = router;