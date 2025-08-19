const Listing = require('../models/listing.js')
const {listingSchema,reviewSchema} = require('../schema.js')

module.exports.index=async(req,res)=>{
   const alllistings=await Listing.find();
   res.render('listings/index.ejs',{alllistings});
}

module.exports.showListing=async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path:'review',populate:{path:'author'}}).populate('owner');
   
  
  if(!listing){
      req.flash('error','the listing you requested for does not exist')
       return res.redirect('/listings')
   }
  console.log(listing)
  res.render('listings/show.ejs', { listing });
}

module.exports.renderNewForm=(req,res)=>{
   
   res.render('listings/new.ejs');
}

module.exports.createListing = async (req, res) => {
  try {
    // destructure file details from multer-cloudinary
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, '...', filename);

    // validate form data
    //let result = listingSchema.validate(req.body.listing);
   //  if (result.error) {
   //    throw new ExpressError(400, result.error);
   //  }

    // create new listing
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    await newListing.save();

    req.flash('success', 'New listing added!!!');
    res.redirect('/listings');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Something went wrong!');
    res.redirect('/listings/new');
  }
};

module.exports.renderEditPAge=async (req,res)=>{
    let {id}= req.params;
    const listing=await Listing.findById(id)

    let originalUrl=listing.image.url;
     
    let transformedUrl = originalUrl.replace(
  '/upload',
  '/upload/h_300,w_250,e_blur:400/'
   );
   console.log(transformedUrl)
    if(!listing){
      req.flash('error','the listing you requested for does not exist')
       return res.redirect('/listings')
   }
    res.render('listings/edit.ejs',{listing,transformedUrl})
}

module.exports.updateListing=async (req,res)=>{
    let {id}= req.params;
    
    let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(typeof req.file !=='undefined'){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }

    req.flash('success','"listing updated!!!"')
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing=async(req,res)=>{
   let {id}= req.params;
   req.flash('success','" listing deleted!!!"')
   await Listing.findByIdAndDelete(id);
   res.redirect('/listings');
}