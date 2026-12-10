const express = require('express');
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const connectDB = require("./config/db");


const dotenv = require('dotenv');
const path = require("node:path");
const multer = require('multer');
const cors = require("cors");


const app = express();

// Load environment variables used for the server port and other configuration.
dotenv.config();

const corsOptions = {
    origin : 'https//shishirdeveloper.com',
    methods : ['GET','POST'],
    allowedHeaders : ['Content-Type','Authorization'],
    credentials:true
}

//app.use(cors(corsOptions));
app.use(cors());

app.use((err, req, res, next) => {
    console.log(err.message);

    res.status(400).json({
        success: false,
        message: err.message
    });
});


// Serve uploaded files from the uploads directory.
app.use("upload/", express.static(path.join(__dirname, "../uploads")));

// Read the server port from the environment configuration.
const PORT = process.env.PORT;

// Parse incoming JSON request bodies before routes handle them.
app.use(express.json());
connectDB();

// User Routes
app.use("/api/v1/users",userRoutes);


// Mount all user endpoints under the shared /api/v1/users base path.
app.use("/api/v1/users", userRoutes);

// Mount product CRUD and pagination endpoints.
app.use("/api/v1/products", productRoutes);

// Mount order CRUD and pagination endpoints.
app.use("/api/v1/orders", orderRoutes);


app.use((err, req, res, next) => {
    // Multer file size error
    if (err instanceof multer.MulterError) {

        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "File size must not exceed 5 MB"
            });
        }

        // File type error
        if (err.message === "Only JPEG and PNG allowed") {
            return res.status(400).json({
                success: false,
                message: "Only JPEG and PNG files are allowed"
            });
        }
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }
});
// Start the HTTP server on the configured port.
app.listen(PORT, () => {
    console.log("server running 8000");
})