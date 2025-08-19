
const Listing = require('./models/listing.js')
const Review = require('./models/reviews.js')
const ExpressError=require('./utils/ExpressError.js')
const {listingSchema,reviewSchema} = require('./schema.js')

module.exports.isLoggedin = (req,res,next)=>{
   
    if(!req.isAuthenticated()){
      req.session.redirecturl=req.originalUrl;
      req.flash('error','you must be logged in!!')
      return res.redirect('/login')
   }
   next();
}

module.exports.saveRedirectUrl= (req,res,next)=>{
     if(req.session.redirecturl){
      res.locals.redirectUrl=req.session.redirecturl;
      
     }
     next();
}

module.exports.isOwner= async(req,res,next)=>{
   let {id}=req.params;
   const listing = await Listing.findById(id);
   if(!listing){
      req.flash('error','Cannot find that listing!');
      return res.redirect('/listings');
   }
   if(!listing.owner._id.equals(res.locals.currUser._id)){
      req.flash('error','you are not the owner of this listing');
     return  res.redirect(`/listings/${id}`)
   }
   next();
}

module.exports.isReviewOwner= async(req,res,next)=>{
   let {reviewId,id}=req.params;
   const review = await Review.findById(reviewId);
   if(!review){
      req.flash('error','Cannot find that Review!');
      return res.redirect('/listings');
   }
   if(!review.author._id.equals(res.locals.currUser._id)){
      req.flash('error','you are not the owner of this review');
     return  res.redirect(`/listings/${id}`)
   }
   next();
}
module.exports.validateReview=(req,res,next)=>{
   let {error} = reviewSchema.validate(req.body);
   console.log(error);
   if(error){
      throw new ExpressError(404,error);
   }else{
      next();
   }

}

module.exports.validateListing=(req,res,next)=>{
   let {error} = listingSchema.validate(req.body);
   console.log(error);
   if(error){
      throw new ExpressError(404,error);
   }else{
      next();
   }

}