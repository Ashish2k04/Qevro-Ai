import 'dotenv/config';
import mongoose from 'mongoose';

async function connectDB() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB is connected!');
}

export default connectDB;
