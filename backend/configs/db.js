import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();


// async function connectDb() {
//     try{
//         await mongoose.connect(process.env.MONGODB_URL);
//         console.log("Connected to MongoDB");
//     }
//     catch(err){
//         console.log(err);
//     }
// }

// console.log(process.env.MONGODB_URL);

const connectDB = mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err));

export default connectDB;