import e from "express";
import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

//! App layer middleware
//? Attached directly to the Express app object using app.use() or app.METHOD()

//! 1: global app level mw :-
const auth = function (req, res, next) {
  if (req.body.user) {
    console.log("Request has been authenticated :)");
    next();
  } else {
    console.log("Authentication failed");
    res.json({ success: false, message: "Authentication failed" }); // break req-res cycle
  }
};

app.use(auth); // load auth mw

//! 2: path based app mw :-
app.use("/user", (req, res, next) => {
  console.log("invoked path based middleware");
  next();
});


// routes :-

app.post("/", (req, res) => {
  res.send("this is root route");
});

app.get("/user/:userId", (req, res) => {
  res.send("User data");
});

app.listen(port);
