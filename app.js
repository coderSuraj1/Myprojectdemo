
if(process.env.NODE_ENV !="production"){
   require('dotenv').config();
}



const express=require('express');
const app=express();
const Listing = require('./models/listing.js')
const path = require('path');
const methodOverride = require('method-override');
const ejsMate= require('ejs-mate')
const wrapAsync=require('./utils/wrapAsync.js')
const ExpressError=require('./utils/ExpressError.js')
const {listingSchema,reviewSchema} = require('./schema.js')
const Review = require('./models/reviews.js')
const listing = require('./routes/listings.js')
const reviews = require('./routes/reviews.js')
const userRouter = require('./routes/user.js')


const session = require('express-session')
const MongoStore = require('connect-mongo');
const flash=require('connect-flash')
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js')
const dbUrl= process.env.ATLAS_URL

const store=MongoStore.create({
   mongoUrl:dbUrl,
   crypto:{
      secret:process.env.SECRET
   },
   touchAfter:24*3600,
});
   
store.on('error',()=>{
   console.log('error on mongo session store',err)
})

const sessionOptions={
   store,
   secret:process.env.SECRET,
   resave:false,
   saveUninitialized:true,
   cookie:{
      expires:Date.now()+7*24*60*1000,
      maxAge:7*24*60*1000
   }
}

const mongoose = require('mongoose');


app.use(session(sessionOptions))
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}))
app.use(methodOverride('_method')); 
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,'/public')));
app.use(passport.initialize());
app.use(passport.session());



passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


async function main() {
  await mongoose.connect(dbUrl);
}

main()
.then(()=>{console.log('connection successful')})
.catch((err)=>{console.log(err)})

app.use(flash()) 
app.use((req,res,next)=>{
   res.locals.success=req.flash('success');
   res.locals.error=req.flash('error');
   res.locals.currUser=req.user;
   next();
})

app.use('/listings',listing)
app.use('/',userRouter  )
app.use('/listings/:id/reviews',reviews)




app.get('/',(req,res)=>{
   res.render('listings/landing.ejs');
})







app.use((req,res,next)=>{
   next(new ExpressError(404, 'Page Not Found'));
})

app.use((err,req,res,next)=>{
   let{status=400,message='something went wrong'}=err;
   res.status(status).render('listings/error.ejs',{message});
})

app.listen(8080,()=>{
    console.log('listening on port 8080');
})
