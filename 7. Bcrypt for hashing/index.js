import express from "express";
import connect_DB from "./db.js"; // import function to connect to DB
import userDataModel from "./schemas/userData.js";

import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcrypt"; //? 1. import bcrypt

const PORT = 3000;
const app = express();

app.use(express.json());

// connect to DB -->
connect_DB();

// home route -->
app.get("/", (req, res) => {
  res.send("hello express !");
});

//? register route -->
app.post("/register", async (req, res) => {
  //! hash password before saving in DB ->
  const hashPass = await bcrypt.hash(req.body.password, 10); //? 10 is salt rounds

  //! create an entry in DB ->
  await userDataModel.create({
    email: req.body.email,
    password: hashPass,
  });

  console.log(req.body);
  res.send("registered !");
});

//? login route -->
app.post(
  "/login",
  async (req, res, next) => {

    //? check if email exists in DB ->
    const user = await userDataModel.findOne({ email: req.body.email });
    if (!user) return res.status(404).json({ message: "email not registered!" });

    //? compare passwords in Db and the one that is sent in req ->
    const isMatch = await bcrypt.compare(req.body.password, user.password);

    //? varify password ->
    if (!isMatch) return res.status(401).json({message: "authentication failed!"});

    next();
  },
  async (req, res) => {
    res.send("login done :)");
  },
);

app.listen(PORT, () => {
  console.log(`app is listening on https://localhost:${PORT}`);
});
