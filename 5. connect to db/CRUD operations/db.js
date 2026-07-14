import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connect_DB = async () => {
  try {
    const conn = mongoose.connect(process.env.DB_URI);
    console.log("DB connected");
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};

export default connect_DB;
