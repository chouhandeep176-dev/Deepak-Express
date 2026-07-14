import express from "express";

const app = express();
const port = 3000;

//! Built-in middlewares :-
//? the already available mw in express app

// for serving static files :-
app.use("/static", express.static("public"));      

// for parsing json came via request :-
app.use(express.json());


app.get("/", (req, res) => {
  res.send("hello Express !");
});

app.get("/admin", (req, res) => {

  console.log(req.body);
  res.send("hello Express !");
})

app.listen(port);
