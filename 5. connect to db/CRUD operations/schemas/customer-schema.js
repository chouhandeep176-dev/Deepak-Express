import { Schema, model } from "mongoose";

const Customer = new Schema({
  name: { type: String, required: true, maxLength: 30 },
  age: { type: Number },
  weight: { type: Number, required: false },
});

const customerModel = model("customer-data", Customer);

export default customerModel;
