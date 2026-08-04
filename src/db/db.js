import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("Db Connected");
  } catch (err) {
    console.log(err);
  }
};

export default dbConnect;
