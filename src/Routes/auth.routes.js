const express = require('express')
const router = express.Router();
const authController = require('../controllers/auth.controllers')

// one routes for registration
router.post('/register',authController.registerUser )
// one for login
router.post('/login', authController.loginUser)
router.post('/logout', authController.logoutUser)

module.exports = router