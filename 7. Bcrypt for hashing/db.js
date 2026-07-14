import mongoose from "mongoose";

const connect_DB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("connected to DB.");
  } catch (err) {
    console.log("ERROR : ", err);
    process.exit(1);
  }
};

export default connect_DB;
