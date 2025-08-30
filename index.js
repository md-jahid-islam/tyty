const express = require("express");
const mongoose = require("mongoose");
const mongodb = require("./db");
const Schema = mongoose.Schema;
const app = express();
const router = express.Router();
app.use(express.json());
app.use(router);

mongodb()
const RegistrationSchema = new Schema({
  name: String,
  age: Number,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

 const registrationsuser = mongoose.model("User", RegistrationSchema);

 router.post("/registration" , function (req , res){
 const {name , age, email, password} = req.body;
 console.log(name , age, email, password);

 const User = new registrationsuser({
  name,
  age,
  email,
  password

 })
 User.save()
 res.status(200).send("successfully")

 })

 app.listen(8000, () => {
  console.log("Server is running");
 });
