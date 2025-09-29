const mongoose = require('mongoose');

const connectDB = async() =>{
    try {
        await mongoose.connect("mongodb://localhost:27017/bogApp");
        console.log("MongoDB Connected");;
    } catch (error) {
        console.log("DB connection failed", error.message);
        process.exit(1);
    }

};
module.exports = connectDB;