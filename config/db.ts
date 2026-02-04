import mogoose from 'mongoose';
export const connectDB = async () => {
    await mogoose.connect(process.env.MONGO_URI as string);
    console.log('MongoDB connected');
}