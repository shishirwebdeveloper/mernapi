const express = require('express');
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const connectDB = require("./config/db");

const app = express();


app.use(express.json());
connectDB();

// User Routes
app.use("/api/v1/users",userRoutes);

// product Routes
app.use("/api/v1/product",productRoutes)


app.listen(8000,()=>{
    console.log("server running 8000");
})