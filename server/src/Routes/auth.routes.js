const express= require('express');
const authController = require('../controllers/auth.controller')
const authmiddleware = require('../middlewares/auth.middleware')
const router = express.Router();


router.post('/register' , authController.registerUser)
router.post('/login' , authController.loginUser)
router.post('/sendOtp' ,authmiddleware.authUser, authController.sendVerifyOtp)
router.post('/verifyEmail', authmiddleware.authUser, authController.verifyEmail)
router.get('/isAuth' , authmiddleware.authUser , authController.isAuthorized)
router.post('/resetOtp' , authController.resetOtp)
router.post('/resetPass' , authController.resetPass)
router.post('/logout' , authController.logoutUser)


module.exports=router;