const dotenv = require("dotenv");
dotenv.config({ path: require("node:path").join(__dirname, ".env") });

const express = require("express");
const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/db");
const path = require("node:path");

const app = express();

app.use(express.json());
connectDB();

// User Routes
app.use("/api/v1/users",userRoutes);


app.listen(8000,()=>{
    console.log("server running 8000");
})