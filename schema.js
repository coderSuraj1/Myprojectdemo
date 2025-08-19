const Joi = require('joi');



// Joi schema for validating listing data
module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0), // Added min(0) for price validation
    // Changed image to be a direct string, aligning with Mongoose schema
    // Now explicitly allows null in addition to empty string
    image: Joi.string().uri().allow("", null).optional() 
  }).required()
});


module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required()
  }).required()
});
