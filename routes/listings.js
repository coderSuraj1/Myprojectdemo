const express=require('express');
const router=express.Router();


const wrapAsync=require('../utils/wrapAsync.js')
const ExpressError=require('../utils/ExpressError.js')
const {listingSchema,reviewSchema} = require('../schema.js')
const Listing = require('../models/listing.js')
const {isLoggedin,isOwner,validateListing} = require('../middlewares.js')
const listingController =require('../controllers/listings.js');
const {storage} =require('../CloudConfig.js');
const multer  = require('multer')
const upload = multer({ storage })




router.route('/')
//index route
      .get( wrapAsync(listingController.index))
//create route
      .post(isLoggedin,upload.single('listing[image]'), wrapAsync(listingController.createListing))
          


//new route
router.get('/new',isLoggedin,listingController.renderNewForm)


router.route('/:id')
//show route
   .get( wrapAsync(listingController.showListing))
//update route
   .put( isLoggedin, isOwner,upload.single('listing[image]'),validateListing,  wrapAsync(listingController.updateListing))
// delete route
   .delete(isLoggedin,isOwner, wrapAsync(listingController.deleteListing))

//edit route
  router.get('/:id/edit',wrapAsync(listingController.renderEditPAge))


module.exports=router;





