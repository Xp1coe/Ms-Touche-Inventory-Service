const mongoose = require('mongoose');
// const uri = require
const connectDB = (uri)=>{

    mongoose
    .connect(uri,{ 
        useNewUrlParser: true, useUnifiedTopology: true 
    })
    .then(()=> console.log("MongoDB Connected Successfully!!!"))
    .catch((err)=>{
        console.log(err);
    })
}

module.exports = connectDB;