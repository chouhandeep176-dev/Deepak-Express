import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Create __dirname manually
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//! send() :-
//? explain: send the response in many formats (HTML, object, string) ->
app.get("/", (req, res) => {
  res.send("hello deepak"); // string
  // res.send({Name: "deepak", age: 19}); // object
  // res.send("<h1>hello world </h1>");
  // res.status(500).send({error: "something went wrong!"});
});

//! json() :-
//? explain: send back the response in the json format ->
app.get("/users", (req, res) => {
  // res.json(null);
  // res.json({ Name: "deepak", age: 19 });
  res.json([1, 2, 3]);
});

//! end() :-
//? explain: it stops the reaponse process and sends back nothing  ->
app.get("/about", (req, res) => {
  res.end(); // generally used within consitionals
});

//! redirect() :-
//? explain: it redirects the users to another route or different website ->
app.get("/youtube", (req, res) => {
  // res.redirect("https://www.youtube.com"); // to different website
  res.redirect("/posts");
});

app.get("/posts", (req, res) => {
  res.send("Hello ji kya haal chaal");
});

//! download() :-
//? explain: it prompts the user to download a file forcefully ->
app.get("/download", (req, res) => {
  res.download("./images/water.jpg", "water.jpg");
});

//! sendFile() :-
//? explain: it shows the file to the user in the different tab ->
app.get("/send", (req, res) => {
  res.sendFile(__dirname + "/images/water.jpg");
});


app.listen(PORT);