const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const DB_URL = process.env.DB_URL;

// Establish the application's connection to the local MongoDB OLX database.
const connectDB = async ()=>{
    try {
        await mongoose.connect(DB_URL);
        console.log("MongoDB database connected successfully")
    } catch (error) {
        console.error("Not connected",error);
        process.exit(1);
    }
}

module.exports = connectDB;