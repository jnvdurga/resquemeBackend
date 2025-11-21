import mongoose from "mongoose";

const connectdb = async ()=>{
    try {
        const connection = await mongoose.connect(process.env.MongoURL,{
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000
        })
        console.log(`MongoDB connected: ${connection.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

export default connectdb;