const express=require('express');
const router=express.Router({mergeParams:true});
const wrapAsync=require('../utils/wrapAsync.js')
const ExpressError=require('../utils/ExpressError.js')
const {listingSchema,reviewSchema} = require('../schema.js')
const Listing = require('../models/listing.js')
const Review = require('../models/reviews.js')
const {validateReview,isLoggedin,isReviewOwner} =require('../middlewares.js');
const reviewController = require('../controllers/reviews.js');






router.post('/',isLoggedin,wrapAsync(reviewController.postReview))

router.delete('/:reviewId',isLoggedin,isReviewOwner,wrapAsync(reviewController.deleteReview))

module.exports=router;