const dotenv = require("dotenv");
dotenv.config({ path: require("node:path").join(__dirname, ".env") });

const express = require("express");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const connectDB = require("./config/db");
const path = require("node:path");
const app = express();

// Load environment variables used for the server port and other configuration.
dotenv.config();

// Serve uploaded files from the uploads directory.
app.use("upload/", express.static(path.join(__dirname, "../uploads")));

// Read the server port from the environment configuration.
const PORT = process.env.PORT;

// Parse incoming JSON request bodies before routes handle them.
app.use(express.json());

// Establish the MongoDB connection.
connectDB();

// Log application middleware errors.
const logger2 = async (err, req, res, next) => {
    console.error(err);
    next();
}

app.use(logger2);

// Mount all user endpoints under the shared /api/v1/users base path.
app.use("/api/v1/users", userRoutes);

// Mount product CRUD and pagination endpoints.
app.use("/api/v1/products", productRoutes);

// Start the HTTP server on the configured port.
app.listen(PORT, () => {
    console.log("server running 8000");
});