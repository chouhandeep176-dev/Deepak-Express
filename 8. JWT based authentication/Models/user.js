import { Schema, model } from "mongoose";

const userSchema = new Schema({
  email: { type: "String", required: true },
  password: { type: "String", required: true },
});

const userModel = model("credential-of-user", userSchema);

export default userModel;
