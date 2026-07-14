import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connect_DB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("Connected to database");
  } catch (err) {
    console.log("ERROR : ", err);
    process.exit(1);
  }
};

export default connect_DB;
