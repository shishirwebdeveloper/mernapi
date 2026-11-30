const mongoose = require("mongoose");

// Defines the fields stored for a User document in MongoDB.
const userSchema = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
  age:Number,
  city:String,
  resetPasswordToken: String,
  resetPasswordExpires: Date
});

const User = mongoose.model("User",userSchema);

module.exports = User;