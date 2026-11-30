const mongoose = require('mongoose');

// Establish connection to MongoDB Atlas
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed');
        console.error(error.message);
        process.exit(1);
    }
};

// Export the database connection function
module.exports = connectDB;