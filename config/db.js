
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const mongoURI = process.env.DB_URL;

        if (!mongoURI) {
            throw new Error("DB_URL is missing. Check your .env file.");
        }

        await mongoose.connect(mongoURI);

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;
