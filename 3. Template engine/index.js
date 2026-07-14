import express from "express";
const app = express();
const port = 3000;

//! template engine
//? they are used to generate dynamic HTML files to be sent to client :-

app.set("view engine", "ejs");

app.get("/html", (req, res) => {
  res.render("index", { name: "deepak" });
});


app.get("/", (req, res) => {
  res.send("hello ji !!");
});

app.listen(port);
