const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Connected Sucessfully")
    } catch (error) {
        console.error("MongoDb Connection Fail");
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = connectDb;