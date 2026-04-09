import mongoose from "mongoose";

 const connectDatabase = async () => {
    try {
        const conn = await mongoose.connect(process.env.MongoDB_URL, );
        console.log(`MongoDB connected: ${conn.connection.host}`);

    } catch (error) {

        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
}

export default connectDatabase;

