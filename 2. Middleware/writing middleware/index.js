import express from "express";
const app = express();
const port = 3000;

//! request --- Middleware --- response
//? 1. Authentication
//? 2. Validation
//? 3. Error handling
//? 4. Manipulating requestans response objects
//? 5. Ending the request-response cycle
//? 6. Calling the next middleware in the stack.

//* login -> Authentication -> validation :-

//? login Middleware -->
const logger = function (req, res, next) {
  console.log("Logged in :)");
  next();
};
app.use(logger); // load middleware

//? Authentication Middleware -->
const auth = function (req, res, next) {
  console.log("got authenticated ");
  next();
};
app.use(auth);

//? validation Middleware -->
const validate = function (req, res, next) {
  console.log("got validated ");
  next();
};
app.use(validate);

//! routes -->
app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.get("/data", (req, res) => {
  res.send("data");
});

app.listen(port);
