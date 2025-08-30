const mongoose = require('mongoose');
const mongodb = ()=>{
    mongoose.connect(
        "mongodb+srv://00000000:zIGoFNVRA7kgfdP5@cluster0.sjrdz.mongodb.net/useData?retryWrites=true&w=majority&appName=Cluster0"
    )
 .then(() => console.log("DB Connected!"));

 }
 
 module.exports = mongodb;

 // zIGoFNVRA7kgfdP5
