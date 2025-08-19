const express=require('express');
const wrapAsync = require('../utils/wrapAsync');
const router=express.Router();
const User = require('../models/user.js')
const passport = require('passport');
const {saveRedirectUrl} = require('../middlewares.js')
const userController = require('../controllers/users.js')


router.route('/signup')
  .get(userController.renderSignUpPage)
  .post(wrapAsync(userController.createUser))

router.route('/login')
   .get(userController.renderLoginForm)

   .post(
    saveRedirectUrl,
    passport.authenticate('local',
    {
    failureRedirect:'/login',
    failureFlash:true,
    
    }
),userController.loginUser)



router.get('/logout',userController.logoutUser)

module.exports=router;