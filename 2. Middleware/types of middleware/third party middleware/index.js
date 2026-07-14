import express from "express";

const app = express();

//! third part middleware 
//? Created by third party community to add extra features to Express app

//? 1. "morgen" : log "req" data (http, url, status, res time, res size in bytes) :-
import morgan from "morgan";
app.use(morgan("dev"));

//? 2. "dotenv": A ".env" file stores environment variables using "KEY=VALUE" syntax and is loaded into "process.env" using dotenv :-
import dotenv from "dotenv";
dotenv.config();

const port = process.env.port; // access .env file data

//? 3. "cookie-paser": parse cookie so express could use it :- 
import cookieParser from "cookie-parser";
app.use(cookieParser());


app.get("/", (req, res) => {
  res.send(`hello bhai sahab : ${process.env.admin}`)
});

app.post("/user/:userId", (req, res) => {
  res.send("hello bhai sahab");
});

app.post("/check", (req, res)=>{
  res.json({
    cookie: req.cookies
  })
})

app.listen(port);
