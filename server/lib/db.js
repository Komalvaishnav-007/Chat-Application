import mongoose from "mongoose";

// MongoDB connection
export const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("MongoDB connection successful");
        });

        await mongoose.connect(`${process.env.MONGODB_URI}`, {
            dbName: "Chat_app",
           
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
};