const express = require('express');
const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/db");
const dotenv = require('dotenv');
const path = require("node:path");

const app = express();

dotenv.config();

app.use("upload/",express.static(path.join(__dirname,"../uploads")));


const PORT = process.env.PORT;

app.use(express.json());

connectDB();

const logger = async(req,res,next)=>{
   console.log('India'); 
   next();
}

const logger2 = async(err,req,res,next)=>{
    console.error(err);
   //console.log('UP');
   next();
}

app.use(logger2);

// User Routes
app.use("/api/v1/users",userRoutes);


app.listen(PORT,()=>{
    console.log("server running 8000");
})