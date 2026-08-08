import mongoose from "mongoose";

// database connection
const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI, {});
        console.log("DB connected successfully")
    } catch(error) {
        console.log("Getting an error with connection the database is called:-", error.message);
        process.exit(1);
     }
};

export default connectDB;