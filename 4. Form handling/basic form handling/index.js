import express, { urlencoded } from "express";
const app = express();
const port = 3000;

//! urlenconded form data
//? to read "urlenconded form data", use "urlencoded" middleware :-
app.use(urlencoded());

app.post("/form", (req, res) => {
  console.log(req.body); // log form data

  res.send("form data recieved");
});

app.get("/", (req, res) => {
  res.send("hello world !!");
});

app.listen(port);
