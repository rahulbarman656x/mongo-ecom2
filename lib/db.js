import mongoose from "mongoose";

const connectDB = async () => {
    if (mongoose.connections[0].readyState >=1) {
        console.log("Already connected");
        return;
    } await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");
}
export default connectDB;