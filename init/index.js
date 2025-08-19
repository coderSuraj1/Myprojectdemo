const Listing=require('../models/listing.js');
const mongoose=require('mongoose');
const initData=require('./data.js');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

main()
.then(()=>{console.log('connection successful')})
.catch((err)=>{console.log(err)})

const initDB = async  ()=>{
   await Listing.deleteMany({})
   initData.data=initData.data.map((obj)=>({...obj,owner:"688df66e9058dba912088d28"}))
   await Listing.insertMany(initData.data);
}

initDB();