import express from "express";
const app = express();
const port = 5000;

//? Traditional way to define a route :-
app.get("/about", (req, res) => {
  res.send("hello bhai sahab");
});

//? Using route method :-
//! explain: add multiple http request methods with same route 
app
  .route("/user/:userId")
  .get((req, res) => {
    res.send(`Get user info of '${req.params.userId}'`);
  })
  .post((req, res) => {
    res.send(`Added user is '${req.params.userId}'`);
  })
  .put((req, res) => {
    res.send(`Updated user data of '${req.params.userId}'`);
  })
  .delete((req, res) => {
    res.send(`Deletd user is '${req.params.userId}'`);
  });

app.listen(port);
