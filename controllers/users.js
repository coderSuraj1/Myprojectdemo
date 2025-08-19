const User = require('../models/user.js');


module.exports.renderSignUpPage=async(req,res)=>{
    res.render('user/userform.ejs');
}

module.exports.createUser=async(req,res,next)=>{

    try{
        let {username,email,password}= req.body;
  let newUSer =new User({email ,username})

  const registeredUser = await User.register(newUSer ,password)
  req.login(registeredUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash('success','user registered successfully.. WELCOME!')
    res.redirect('/listings')
  })
  
    }catch(e){
        req.flash('error','user already exists')
        res.redirect('/signup')
    }
   
}

module.exports.renderLoginForm=async(req,res)=>{
   res.render('user/login.ejs')
}

module.exports.loginUser=async(req,res)=>{
    req.flash('success','login successful WELCOME BACK!')
    let redirectUrl=res.locals.redirectUrl || '/listings'
    res.redirect(redirectUrl);
}

module.exports.logoutUser=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            next(err)
        }
        req.flash('success','you are now logged out');
        res.redirect('/listings')
    })
}
